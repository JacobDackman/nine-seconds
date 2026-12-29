// Plays the built page in a real browser, the way it is used at a booth. Needs Node and Playwright with its Chromium:
//   ./gradlew :web:booth
// or, for a page in another folder:
//   node web/check/booth.cjs <folder> [words in the name of a check]
// Every page gets a clock that moves only when told, so a whole game takes a few seconds and a page that hangs is noticed.
const { chromium, devices } = require('playwright')
const { createServer } = require('http')
const { readFileSync, existsSync } = require('fs')
const { join, extname } = require('path')

const SITE = process.argv[2] ?? join(__dirname, '../build/site')
const PROOFS = [...readFileSync(join(__dirname, '../../core/src/commonMain/kotlin/nine/Proofs.kt'), 'utf8').matchAll(/^    "(.*)",$/gm)]
  .map((m) => m[1].replaceAll('\\$', '$'))
const TYPES = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' }

/** The page's clock, and a gamepad: `pad` is which way the stick points and which buttons are down. */
function control() {
  let now = 0, last = 0
  const frames = new Map()
  // To a browser every call from this file looks like a visitor's click. Real sound waits for a real one.
  let touched = false
  for (const e of ['pointerdown', 'keydown']) window.addEventListener(e, (x) => { touched ||= x.isTrusted }, true)
  const resume = AudioContext.prototype.resume
  AudioContext.prototype.resume = function () { return touched ? resume.call(this) : new Promise(() => {}) }
  window.AudioContext = class extends AudioContext { constructor() { super(); this.suspend() } }
  performance.now = () => now
  window.requestAnimationFrame = (f) => (frames.set(++last, f), last)
  window.pad = null
  navigator.getGamepads = () => pad === null ? [] : [{
    axes: [pad.x ?? 0, pad.y ?? 0], buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: pad.down?.includes(i) ?? false })),
  }]
  // Nobody waits for the long timers: a check runs them when it wants to.
  const { setTimeout: soon, clearTimeout: clear } = window
  window.long = new Map()
  window.setTimeout = (f, ms, ...rest) => {
    if (ms < 10000) return soon(f, ms, ...rest)
    const id = -1 - long.size
    long.set(id, f)
    return id
  }
  window.clearTimeout = (id) => id < 0 ? long.delete(id) : clear(id)
  window.panel = () => window.dispatchEvent(new KeyboardEvent('keydown', { code: 'F2' }))
  window.step = (n) => {
    for (let i = 0; i < n; i++) {
      now += 1000 / 60 + 1e-6
      const due = [...frames.values()]
      frames.clear()
      for (const f of due) f(now)
    }
    return game.dataset.phase
  }
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
/** Fails if the page doesn't answer. */
const answer = (p, what, arg) => Promise.race([p.evaluate(what, arg), wait(8000).then(() => { throw new Error('the page hangs') })])
const text = (p, id) => answer(p, (id) => document.getElementById(id).textContent, id)
const pad = (p, state, ticks) => answer(p, ([state, ticks]) => { window.pad = state; return step(ticks) }, [state, ticks])
/** Hardly anything to draw, so that minutes pass quickly. */
const SMALL = { viewport: { width: 400, height: 225 } }
/** Lets time pass, in pieces, so that a slow machine doesn't look like a page that hangs. */
const sit = async (p, state, seconds) => { for (let i = 0; i < seconds; i += 3) await pad(p, state, 180) }
const same = (is, should, what) => { if (is !== should) throw new Error(`${what}: ${is} instead of ${should}`) }

/** Films until the clip is ready. A recorder works in real time, so the page gets a moment between the steps. */
async function untilFilmed(p) {
  for (let i = 0; i < 200 && await text(p, 'film') !== 'Save clip'; i++) {
    await answer(p, () => step(12))
    await wait(10)
  }
  same((await text(p, 'film')).trim(), 'Save clip', 'the clip')
}

/** From the title to the score with nothing but a gamepad, badly: everybody just runs to the right. */
async function toTheScore(p, to = 'end') {
  let phase = await pad(p, { down: [0] }, 2)
  for (let i = 0; i < 1500 && phase !== to; i++) {
    if (phase === 'ready' || phase === 'play') phase = await pad(p, { x: i % 3 ? 1 : 0, down: [] }, 20)
    else phase = await pad(p, { down: i % 2 ? [9] : [] }, 10)
  }
  same(phase, to, 'after five turns')
}

/** What the staff would do: open the panel, name the two teams, close it. */
const teams = (p, a, b) => answer(p, ([a, b]) => {
  panel()
  document.getElementById('staff-side-0').value = a
  document.getElementById('staff-side-1').value = b
  panel()
  step(5)
}, [a, b])

/** Today's perfect runs on the board, played for two teams, as after a busy morning. */
const busy = (p) => answer(p, (runs) => {
  const d = new Date(), two = (n) => String(n).padStart(2, '0'), day = [d.getFullYear(), two(d.getMonth() + 1), two(d.getDate())].join('-')
  localStorage.setItem('nine.board', runs.map((r, i) => `${day} ${r} for=${i % 2 ? 'Northern%20Lights%20XX' : 'Southern%20Cross%20XXX'}`).join('\n'))
  localStorage.setItem('nine.side0', 'Northern Lights XX')
  localStorage.setItem('nine.side1', 'Southern Cross XXX')
}, [...PROOFS, ...PROOFS, ...PROOFS])

const checks = {
  async 'the next crew gets a name, a warm-up and the first rooftop of its own'(open) {
    const p = await open()
    const phase = () => answer(p, () => game.dataset.phase + (game.classList.contains('warm') ? ' of the warm-up' : ''))
    const name = () => text(p, 'crew')
    // Names are drawn at random, and two the same would look like a mistake here.
    await answer(p, () => { let n = 0; Math.random = () => (n = (n + 0.37) % 1) })
    await toTheScore(p)
    const first = await name()
    await answer(p, () => { next.click(); step(40) })
    same(await phase(), 'ready', 'the same crew on the next rooftop')
    await toTheScore(p)
    same(await name(), first, 'the same crew')
    await answer(p, () => { others.click(); step(5) })
    same(await phase(), 'ready of the warm-up', 'a new crew')
    await answer(p, () => { skip.click(); step(5) })
    await toTheScore(p)
    const second = await name()
    if (!(await text(p, 'detail')).includes('on First Light')) throw new Error('not on the first rooftop: ' + await text(p, 'detail'))
    if (second === first) throw new Error('both crews are the ' + first)
    // The other way to hand over: back to the title, and somebody presses Play.
    await answer(p, () => { home.click(); step(5) })
    same(await text(p, 'rooftop'), '1. First Light', 'the title')
    await answer(p, () => { play.click(); step(5) })
    same(await phase(), 'ready of the warm-up', 'the third crew')
    // With two teams up, a new crew chooses for itself.
    await answer(p, () => { home.click(); home.click(); step(5) })
    await teams(p, 'Comets', 'Foxes')
    await toTheScore(p)
    await answer(p, () => { others.click(); step(5) })
    same(await phase(), 'sides', 'a new crew where two teams play')
  },

  async 'a newcomer gets time to read and to think'(open) {
    const p = await open()
    const tick = () => answer(p, () => Number(game.dataset.tick))
    await pad(p, { down: [0] }, 2)
    await pad(p, {}, 30)
    await pad(p, { x: -1 }, 20)
    const from = await tick()
    await pad(p, {}, 120)
    const slow = await tick() - from
    if (slow > 40) throw new Error(`two seconds of standing cost ${slow} ticks`)
    same(await text(p, 'hint'), 'Take your time', 'the hint')
    await pad(p, { y: 1 }, 20)
    if (await tick() - from - slow < 19) throw new Error('a runner who runs is slowed down, too')
    // Through the warm-up, whatever that leaves dark, to the first card between two turns of the rooftop.
    await answer(p, () => { skip.click(); step(30) })
    for (let i = 0; i < 200 && await pad(p, { x: i % 2, y: 1 }, 10) !== 'rewind'; i++);
    // A thumb that hasn't come to rest doesn't wipe the card away.
    await pad(p, {}, 20)
    await pad(p, { x: 1 }, 10)
    same(await pad(p, {}, 60), 'rewind', 'a second and a half after the turn')
    // One that has read it does.
    await pad(p, { x: 1 }, 40)
    await pad(p, {}, 5)
    same(await pad(p, { x: 1 }, 5), 'ready', 'after another push')
  },

  async 'a new crew is shown what to do, and goes on at a press'(open) {
    const p = await open()
    await answer(p, () => { play.click(); step(5); skip.click(); step(40) })
    same((await text(p, 'power')).startsWith('Follow the line'), true, 'the first runner')
    // Down the line to the plate, a brick on it, and on to both lanterns.
    await pad(p, { x: 1, y: 1 }, 30)
    await pad(p, { down: [0] }, 6)
    same(await text(p, 'uses-left'), '× 1', 'after the brick')
    await pad(p, { x: 1, y: 0.6 }, 28)
    await pad(p, { x: 0.9, y: -1 }, 26)
    await pad(p, {}, 30)
    same((await text(p, 'done-text')).startsWith('Done!'), true, 'both lanterns lit')
    // One press ends the turn, and another one the card.
    let phase = await pad(p, { down: [0] }, 5)
    for (let i = 0; i < 6 && phase !== 'rewind'; i++) phase = await pad(p, {}, 10)
    same(phase, 'rewind', 'after a press')
    await pad(p, {}, 30)
    same(await answer(p, () => go.checkVisibility({ visibilityProperty: true })), true, 'the button on the card')
    await pad(p, { down: [0] }, 3)
    same(await pad(p, {}, 5), 'ready', 'after another one')
    same(await text(p, 'who'), 'Span', 'the next runner')
  },

  async 'a run without a lantern is nothing to beat'(open) {
    const p = await open()
    let phase = await pad(p, { down: [0] }, 2)
    await answer(p, () => { skip.click(); step(5) })
    for (let i = 0; i < 900 && phase !== 'end'; i++) phase = await pad(p, phase === 'ready' ? { x: -1 } : i % 2 ? { down: [9] } : {}, 20)
    same(await text(p, 'score'), '0 of 9', 'five runners against a wall')
    if ((await text(p, 'detail')).includes('Best run')) throw new Error('praised for nothing')
    await answer(p, () => { again.click(); step(5) })
    same(await text(p, 'target'), '1. First Light', 'nothing to beat')
  },

  async 'a crew may take its time over a plan, and an empty booth goes back to the title'(open) {
    const p = await open('', SMALL)
    const phase = () => answer(p, () => game.dataset.phase)
    await answer(p, () => { play.click(); step(5); skip.click(); step(30) })
    // Almost two minutes of talking, with a hand on the button now and then.
    for (let i = 0; i < 2; i++) {
      await sit(p, {}, 54)
      await pad(p, { down: [0] }, 5)
    }
    same(await phase(), 'ready', 'while they talk')
    await sit(p, {}, 84)
    same(/^Still there\? \d+$/.test(await text(p, 'leaving')), true, 'the page asks')
    await pad(p, { down: [0] }, 5)
    same(await answer(p, () => leaving.hidden), true, 'somebody is there')
    await sit(p, {}, 93)
    same(await phase(), 'title', 'after a minute and a half without a touch')
    // At the score, too, whoever still uses the page keeps it.
    await toTheScore(p)
    for (let i = 0; i < 2; i++) {
      await sit(p, {}, 42)
      await answer(p, () => { window.dispatchEvent(new PointerEvent('pointermove')); step(5) })
    }
    same(await phase(), 'end', 'a hand on the mouse')
    await sit(p, {}, 63)
    same(await phase(), 'title', 'and nobody')
  },

  async 'on their own phone nobody loses the score'(open) {
    const p = await open('', { ...SMALL, hasTouch: true, isMobile: true })
    await toTheScore(p)
    await sit(p, {}, 100)
    same(await answer(p, () => game.dataset.phase), 'end', 'a long while later')
  },

  async 'a crew stays with its team, and its best run counts'(open) {
    const p = await open()
    await teams(p, 'Comets', 'Foxes')
    await toTheScore(p)
    const lit = parseInt(await text(p, 'score'))
    await answer(p, () => { again.click(); step(5) })
    same(await answer(p, () => game.dataset.phase), 'ready', 'no second choice')
    await toTheScore(p)
    same(await text(p, 'tally-2-0'), Math.max(lit, parseInt(await text(p, 'score'))) + ' Comets', 'two runs of one crew')
    same(await text(p, 'tally-2-1'), '0 Foxes', 'the others')
  },

  async 'one tap on the house does not end anything'(open) {
    const p = await open()
    await answer(p, () => { play.click(); step(40); home.click(); step(5) })
    same(await answer(p, () => game.dataset.phase), 'ready', 'after one tap')
    await answer(p, () => { home.click(); step(5) })
    same(await answer(p, () => game.dataset.phase), 'title', 'after a second one')
  },

  async 'a booth with only a gamepad gets to the score and films the run'(open) {
    const p = await open()
    await toTheScore(p)
    await pad(p, {}, 5)
    same(await answer(p, () => mute.classList.contains('asleep')), true, 'the page asks for a click')
    await untilFilmed(p)
    const taken = () => answer(p, () => document.querySelector('#end [data-key]:not([data-key=""])').id)
    same(await taken(), 'again', 'the button a press takes')
    for (const id of ['others', 'next']) {
      await pad(p, { x: 1 }, 5)
      same(await taken(), id, 'after a push to the right')
      await pad(p, {}, 5)
    }
    await pad(p, {}, 60)
    await pad(p, { down: [0] }, 5)
    same(await text(p, 'target'), '2. The Catwalk', 'the next rooftop')
  },

  async 'hammering on the button does not leave the score'(open) {
    const p = await open()
    await toTheScore(p)
    for (let i = 0; i < 60; i++) same(await pad(p, { down: i % 2 ? [0] : [] }, 6), 'end', 'while hammering')
    await pad(p, {}, 60)
    await pad(p, { down: [0] }, 5)
    same(await answer(p, () => game.dataset.phase), 'ready', 'after a pause and one press')
  },

  async 'on a scanned phone the first tap may ask for the clip'(open) {
    const p = await open('?for=Night+Owls#' + PROOFS[0], devices['iPhone 14'])
    for (let i = 0; i < 90 && await answer(p, () => step(10)) !== 'end'; i++);
    await p.locator('#film').tap({ noWaitAfter: true, timeout: 5000 })
    await untilFilmed(p)
    same((await text(p, 'dare-crew')).endsWith(' for Night Owls'), true, 'the team on the picture page')
  },

  async 'the board keeps every run for the team it was played for'(open) {
    const p = await open()
    await teams(p, 'Comets', 'Foxes')
    await toTheScore(p, 'show')
    // Whoever leaves during the replay keeps their run.
    await answer(p, () => { home.click(); step(5) })
    const lit = parseInt(await text(p, 'tally-1-0'))
    if (!(lit > 0)) throw new Error('no lanterns for the team: ' + await text(p, 'tally-1-0'))
    await p.reload()
    await answer(p, () => step(5))
    same(await text(p, 'tally-1-0'), lit + ' Comets', 'after a reload')
    await teams(p, 'Wolves', 'Comets')
    same(await text(p, 'tally-1-0'), '0 Wolves', 'a team nobody has played for')
    same(await text(p, 'tally-1-1'), lit + ' Comets', 'the first team, now on the other side')
    await teams(p, '', '')
    const [file] = await Promise.all([p.waitForEvent('download'), answer(p, () => { panel(); document.getElementById('staff-save').click() })])
    const row = readFileSync(await file.path(), 'utf8').split('\n')[1].split(',')
    same(row[3] + ' ' + row[4], `"Comets" ${lit}`, 'the table')
  },

  async 'a code box that somebody left open closes by itself'(open) {
    const p = await open()
    await answer(p, () => { panel(); document.getElementById('staff-lock').value = '1234'; panel(); panel() })
    same(await answer(p, () => document.getElementById('staff-door').hidden), false, 'the box is open')
    await answer(p, () => { for (const f of long.values()) f() })
    same(await answer(p, () => document.getElementById('staff-door').hidden), true, 'the box is gone')
    same(await pad(p, { down: [0] }, 5), 'ready', 'and a gamepad can play')
  },

  async 'the click that wakes the sound leaves it on'(open) {
    const p = await open()
    await pad(p, { x: 1 }, 5)
    same(await answer(p, () => mute.classList.contains('asleep')), true, 'the page asks for a click')
    await p.locator('#mute').click({ noWaitAfter: true })
    await answer(p, () => step(5))
    // A browser takes a moment to start the sound.
    for (let i = 0; i < 100 && await answer(p, () => { step(1); return mute.classList.contains('asleep') }); i++) await wait(50)
    same(await answer(p, () => mute.className.includes('off')), false, 'muted')
    await p.locator('#mute').click({ noWaitAfter: true })
    await answer(p, () => step(5))
    same(await answer(p, () => mute.className.includes('off')), true, 'muted by a second click')
  },

  async 'nothing covers anything, on any screen'(open) {
    const screens = [[1280, 720], [1920, 1080], [1024, 768, true], [1080, 1920], [1080, 1920, true], [800, 1280, true], [768, 1024, true], [844, 390, true], [750, 342, true], [390, 844, true]]
    await Promise.all(screens.map(async ([width, height, touch]) => {
      const p = await open('', { viewport: { width, height }, hasTouch: touch, isMobile: touch })
      const clear = async (where, ...ids) => {
        const found = await answer(p, (ids) => {
          const all = ids.map((id) => [id, document.getElementById(id)]).filter(([, e]) => e.checkVisibility({ visibilityProperty: true })).map(([id, e]) => [id, e.getBoundingClientRect()])
          const off = all.find(([, r]) => r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight)
          if (off) return off[0] + ' is not on the screen'
          for (const [i, a] of all) for (const [j, b] of all) {
            if (i < j && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) return i + ' lies on ' + j
          }
        }, ids)
        if (found) throw new Error(`${where} at ${width}x${height}: ${found}`)
      }
      // Runners who stand still for long are done, says Start.
      const through = async (to, phase, look = () => {}) => {
        for (let i = 0; phase !== to; i++) {
          phase = await pad(p, phase === 'ready' ? { x: 1 } : phase === 'play' && i % 4 === 3 ? { down: [9] } : {}, 40)
          await look(phase)
        }
      }
      await clear('title', 'play', 'mute', 'before', 'after', 'rooftop')
      // A busy day fills every box there is.
      if (width !== 768) {
        await busy(p)
        await p.reload()
        await p.evaluate(() => document.fonts.ready)
        await answer(p, () => step(5))
      }
      await clear('title on a busy day', 'play', 'mute', 'board-box', 'before', 'after', 'rooftop')
      await answer(p, () => { play.click(); step(5); if (game.dataset.phase === 'sides') document.getElementById('side-1').click(); step(5); skip.click(); step(40) })
      await clear('first turn', 'card', 'act', 'home', 'mute', 'top')
      await clear('first turn', 'live', 'home', 'mute')
      await pad(p, { x: 1 }, 20)
      await pad(p, null, 120)
      await clear('a runner who stands still', 'done', 'who', 'power', 'act', 'live', 'home', 'mute')
      await through('ready', await pad(p, { x: 1 }, 30))
      await pad(p, null, 40)
      await clear('second turn', 'who', 'power', 'act', 'redo', 'home', 'mute')
      await clear('second turn', 'live', 'redo', 'home', 'mute')
      // The score, on the usual screen and on one that stands upright.
      if (width !== 390 && width !== 768) {
        // On the third rooftop, where a turn that failed isn't taken again by itself.
        await answer(p, () => { home.click(); home.click(); step(5); after.click(); after.click(); step(5); play.click(); step(5); if (game.dataset.phase === 'sides') document.getElementById('side-1').click(); step(5); skip.click(); step(40) })
        await through('rewind', 'ready')
        await pad(p, null, 100)
        await clear('between two turns', 'call-next', 'call-news', 'go', 'redo', 'home', 'mute')
        await through('end', 'rewind', (phase) => phase === 'show' && clear('replay', 'moment', 'live', 'skip', 'home', 'mute'))
        await clear('score', 'code', 'photo', 'score', 'again', 'others', 'film', 'mute', 'home')
        await clear('score', 'take', 'mute', 'home', 'verdict')
        // The card itself, too, with the longest names a team may have.
        await answer(p, () => { for (const b of document.querySelectorAll('#tally-2 b')) if (b.scrollWidth > b.clientWidth) throw new Error('a team name is cut'); end.firstElementChild.id = 'result' })
        await clear('score', 'result', 'take')
        await answer(p, () => { home.click(); step(5) })
        await clear('title after a run', 'board-box', 'last', 'play', 'mute', 'before', 'after')
      }
      await p.close()
    }))
  },

  async 'whoever is done with a match left can say so'(open) {
    const p = await open()
    await answer(p, () => { play.click(); step(5); skip.click(); step(40) })
    const offered = () => answer(p, () => !done.hidden)
    await pad(p, { x: 1 }, 20)
    await pad(p, {}, 60)
    same(await offered(), false, 'after a second')
    // On the first rooftop the clock waits while they think.
    same(await text(p, 'hint'), 'Take your time', 'the hint')
    const waiting = parseFloat(await text(p, 'clock'))
    await pad(p, {}, 900)
    same(parseFloat(await text(p, 'clock')), waiting, 'the clock after a while')
    same(await offered(), true, 'after a longer while')
    const left = async () => parseFloat(await text(p, 'clock'))
    let before = await left()
    await pad(p, { down: [9] }, 2)
    await pad(p, {}, 30)
    if (!(before - await left() > 1.5)) throw new Error('time does not fly: ' + (before - await left()))
    // Any move takes it back.
    await pad(p, { x: -1 }, 5)
    before = await left()
    await pad(p, {}, 30)
    if (!(before - await left() < 0.7)) throw new Error('time still flies')
    await pad(p, {}, 940)
    await p.locator('#done').click({ noWaitAfter: true })
    same(await pad(p, {}, 130), 'rewind', 'after a click')
  },

  async 'a clip that fails does not stop the game'(open) {
    // Some computers say that they can film, and then they can't, in one of these ways.
    await Promise.all(['throws', 'ends', 'brings nothing'].map(async (how) => {
      const p = await open('', SMALL)
      await answer(p, (how) => {
        window.starts = 0
        window.MediaRecorder = class {
          state = 'inactive'
          static isTypeSupported() { return true }
          start() {
            starts++
            if (how === 'throws') throw new Error('no encoder')
            this.state = 'recording'
            if (how === 'ends') setTimeout(() => { this.state = 'inactive'; this.onerror?.({}); this.onstop?.() }, 5)
          }
          stop() { this.state = 'inactive'; this.onstop?.() }
        }
      }, how)
      await toTheScore(p)
      for (let i = 0; i < 100 && !await answer(p, () => film.hidden); i++) {
        // Somebody is there, but doesn't choose anything yet.
        await pad(p, { y: 1 }, 60)
        await wait(10)
      }
      if (!await answer(p, () => film.hidden && starts > 0)) throw new Error(`the clip ${how}: ${await answer(p, () => starts + ' tries')}`)
      await p.locator('#again').click({ noWaitAfter: true, timeout: 8000 })
      same(await pad(p, null, 30), 'ready', `Play again when a clip ${how}`)
      same(await pad(p, { x: 1 }, 5), 'play', `a run when a clip ${how}`)
      await p.close()
    }))
  },

  async 'the booth goes on when the network is gone'(open) {
    const p = await open('', { serviceWorkers: 'allow' })
    await p.evaluate(() => navigator.serviceWorker.ready)
    await p.waitForFunction(() => navigator.serviceWorker.controller)
    await p.context().setOffline(true)
    await p.reload()
    await p.evaluate(() => document.fonts.ready)
    same(await pad(p, { down: [0] }, 5), 'ready', 'without a network')
  },

  async 'every winning run opens from its link'(open) {
    await Promise.all(PROOFS.map(async (run) => {
      const p = await open('#' + run)
      same(await text(p, 'banner-score'), '9 of 9', run)
      await p.close()
    }))
  },

  async 'a damaged link says so'(open) {
    const p = await open('#' + PROOFS[0].slice(0, 40))
    await answer(p, () => step(5))
    same(await text(p, 'loop'), 'That code is damaged. Scan it again.', 'the title')
  },
}

async function main() {
  const server = createServer((q, r) => {
    const file = join(SITE, new URL(q.url, 'http://x').pathname.replace(/\/$/, '/index.html'))
    if (!existsSync(file)) return r.writeHead(404).end()
    r.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file))
  }).listen(0)
  const browser = await chromium.launch()
  const results = []
  const one = async ([name, check]) => {
    const contexts = [], errors = []
    const open = async (link = '', device = { viewport: { width: 1280, height: 720 } }) => {
      const c = await browser.newContext({ serviceWorkers: 'block', ...device })
      contexts.push(c)
      await c.addInitScript(control)
      const p = await c.newPage()
      p.on('pageerror', (e) => errors.push(e.message))
      // The page survives its own errors, and only writes them down.
      p.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) errors.push(m.text()) })
      await p.goto(`http://localhost:${server.address().port}/${link}`)
      await p.waitForFunction(() => document.fonts.status === 'loaded')
      await answer(p, () => step(5))
      return p
    }
    try {
      await check(open)
      if (errors.length) throw new Error('on the page: ' + errors[0])
      console.log('ok     ' + name)
      results.push(true)
    } catch (e) {
      console.log(`FAILED ${name}\n       ${e.message}`)
      results.push(false)
    }
    await Promise.race([Promise.all(contexts.map((c) => c.close())), wait(1000)])
  }
  // A few at a time, or a slow machine looks like a page that hangs.
  const todo = Object.entries(checks).filter(([name]) => name.includes(process.argv[3] ?? ''))
  await Promise.all([1, 2, 3, 4].map(async () => { while (todo.length) await one(todo.shift()) }))
  // A page that hangs would keep the browser from closing.
  await Promise.race([browser.close(), wait(3000)])
  process.exit(results.every(Boolean) ? 0 : 1)
}

main()
