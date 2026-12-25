// Plays the built page in a real browser, the way it is used at a booth. Needs Node and Playwright with its Chromium:
//   ./gradlew :web:booth
// or, for a page in another folder:
//   node web/check/booth.cjs <folder>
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
async function toTheScore(p) {
  let phase = await pad(p, { down: [0] }, 2)
  for (let i = 0; i < 600 && phase !== 'end'; i++) {
    if (phase === 'ready' || phase === 'play') phase = await pad(p, { x: i % 3 ? 1 : 0, down: [] }, 20)
    else phase = await pad(p, { down: i % 2 ? [9] : [] }, 10)
  }
  same(phase, 'end', 'after five turns')
}

const checks = {
  async 'a booth with only a gamepad gets to the score and films the run'(open) {
    const p = await open()
    await toTheScore(p)
    await pad(p, {}, 5)
    same(await answer(p, () => mute.classList.contains('asleep')), true, 'the page asks for a click')
    await untilFilmed(p)
    const taken = () => answer(p, () => document.querySelector('#end [data-key]:not([data-key=""])').id)
    same(await taken(), 'again', 'the button a press takes')
    await pad(p, { x: 1 }, 5)
    same(await taken(), 'next', 'after a push to the right')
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
  const results = await Promise.all(Object.entries(checks).map(async ([name, check]) => {
    const context = []
    const open = async (link = '', device = { viewport: { width: 1280, height: 720 } }) => {
      const c = await browser.newContext({ ...device, serviceWorkers: 'block' })
      context.push(c)
      await c.addInitScript(control)
      const p = await c.newPage()
      p.on('pageerror', (e) => { throw e })
      await p.goto(`http://localhost:${server.address().port}/${link}`)
      await p.waitForFunction(() => document.fonts.status === 'loaded')
      await answer(p, () => step(5))
      return p
    }
    try {
      await check(open)
      console.log('ok     ' + name)
      return true
    } catch (e) {
      console.log(`FAILED ${name}\n       ${e.message}`)
      return false
    }
  }))
  // A page that hangs would keep the browser from closing.
  await Promise.race([browser.close(), wait(3000)])
  process.exit(results.every(Boolean) ? 0 : 1)
}

main()
