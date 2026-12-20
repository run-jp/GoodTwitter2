/**
 * Builds a self-contained userscript.
 *
 * The regular build loads the stylesheet and the i18n strings from the
 * GitHub release of the version in package.json, so style changes that are
 * not part of an upstream release would never reach the browser. This script
 * inlines both into a single file.
 *
 * Usage:
 *   bun tools/build/local-bundle.ts [suffix]
 *     Local test build: "GoodTwitter2 (local)", no update URLs, so that
 *     Tampermonkey keeps it apart from the released GoodTwitter2.
 *     Output: dist/goodtwitter2.local.user.js
 *
 *   bun tools/build/local-bundle.ts --release <suffix>
 *     Release build for this fork: keeps the name "GoodTwitter2" and updates
 *     itself from the latest release of RELEASE_REPO.
 *     Output: dist/release/goodtwitter2.user.js
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import pkg from "../../package.json" with { type: "json" }

const DIST = "dist"
const RELEASE_REPO = "run-jp/GoodTwitter2"

const args = process.argv.slice(2)
const release = args[0] === "--release"
const suffix = (release ? args[1] : args[0]) ?? "local"
if (release && !args[1])
    throw new Error("usage: local-bundle.ts --release <suffix>")

const version = `${pkg.version}-${suffix}`
const name = release ? "GoodTwitter2" : "GoodTwitter2 (local)"
const outFile = release ? `${DIST}/release/goodtwitter2.user.js` : `${DIST}/goodtwitter2.local.user.js`
const releaseUrl = `https://github.com/${RELEASE_REPO}/releases/latest/download/goodtwitter2.user.js`

const script = readFileSync(`${DIST}/goodtwitter2.user.js`, "utf8")
const css = readFileSync(`${DIST}/goodtwitter2.style.css`, "utf8")
const i18n = readFileSync(`${DIST}/goodtwitter2.i18n.js`, "utf8")

const headerEnd = script.indexOf("// ==/UserScript==")
if (headerEnd < 0)
    throw new Error("userscript header not found")

let headerLines = script.slice(0, headerEnd)
    .split("\n")
    .filter(line => !/^\/\/ @(require|updateURL|downloadURL)\s/.test(line))
    .filter(line => !/^\/\/ @resource\s+css\s/.test(line))
    .map(line => line
        .replace(/^(\/\/ @name\s+).*$/, `$1${name}`)
        .replace(/^(\/\/ @version\s+).*$/, `$1${version}`))

if (release) {
    headerLines = headerLines
        .map(line => line.replace(/^(\/\/ @homepage\s+).*$/, `$1https://github.com/${RELEASE_REPO}`))
    const last = headerLines.at(-1) === "" ? headerLines.length - 1 : headerLines.length
    headerLines.splice(last, 0,
        `// @updateURL     ${releaseUrl}`,
        `// @downloadURL   ${releaseUrl}`)
}

const header = headerLines.join("\n")
const body = script.slice(headerEnd + "// ==/UserScript==".length)

// Shadow GM_getResourceText so that the "css" resource comes from the inlined string.
const output = `${header}// ==/UserScript==

${i18n.trim()}

;(function (GM_getResourceText) {
${body}
})((function (original) {
    const css = ${JSON.stringify(css)}
    return name => name === "css" ? css : original(name)
})(GM_getResourceText));
`

mkdirSync(outFile.replace(/\/[^/]+$/, ""), { recursive: true })
writeFileSync(outFile, output)
console.log(`wrote ${outFile} (${version})`)
