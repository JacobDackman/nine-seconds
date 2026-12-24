package nine.lab

import nine.QrCode

/** Prints QR codes of texts, one per line of input, as rows of 0 and 1, for checking with another program. */
fun printCodes() {
    for (line in generateSequence(::readlnOrNull)) for (level in QrCode.Level.entries) {
        val code = QrCode.of(line, level) ?: continue
        println((0 until code.size).joinToString(",") { y -> (0 until code.size).joinToString("") { x -> if (code[x, y]) "1" else "0" } })
    }
}
