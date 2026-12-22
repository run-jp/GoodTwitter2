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
 *
 *   bun tools/build/local-bundle.ts --test <suffix>
 *     Test build for testers: "GoodTwitter2 (test)", updates itself from the
 *     TEST_BRANCH branch of RELEASE_REPO, so Tampermonkey can replace it with
 *     newer test builds while it stays apart from the released GoodTwitter2.
 *     Output: dist/test/goodtwitter2.test.user.js
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import pkg from "../../package.json" with { type: "json" }

const DIST = "dist"
const RELEASE_REPO = "run-jp/GoodTwitter2"

const TEST_BRANCH = "test-builds"

const args = process.argv.slice(2)
const mode = args[0] === "--release" ? "release" : args[0] === "--test" ? "test" : "local"
const suffix = (mode == "local" ? args[0] : args[1]) ?? "local"
if (mode != "local" && !args[1])
    throw new Error(`usage: local-bundle.ts --${mode} <suffix>`)

// date versions: <package version>-run.YYYY.MM.DD.NN (NN = release of the day),
// test builds add the base release and -test.NN: 2026.12.22.01-test.001.
// Tampermonkey compares only the first number after "run." as a number and the
// rest as text, so month, day and NN always have two digits, the test number three.
const DATE = /^\d{4}\.\d{2}\.\d{2}\.\d{2}$/
const DATE_TEST = /^\d{4}\.\d{2}\.\d{2}\.\d{2}-test\.\d{3}$/
const isDate = /^\d{4}\./.test(suffix)
if (isDate && !(mode == "test" ? DATE_TEST : DATE).test(suffix))
    throw new Error(`expected ${mode == "test" ? "YYYY.MM.DD.NN-test.NNN" : "YYYY.MM.DD.NN"} (two-digit MM, DD, NN): ${suffix}`)
if (mode == "test" && !isDate && !/-test\.\d{2}$/.test(suffix))
    throw new Error(`test builds end with -test.NN (two digits): ${suffix}`)
const version = isDate ? `${pkg.version}-run.${suffix}` : `${pkg.version}-${suffix}`
const name = {
    release: "GoodTwitter2",
    test: "GoodTwitter2 (test)",
    local: "GoodTwitter2 (local)",
}[mode]
const outFile = {
    release: `${DIST}/release/goodtwitter2.user.js`,
    test: `${DIST}/test/goodtwitter2.test.user.js`,
    local: `${DIST}/goodtwitter2.local.user.js`,
}[mode]
const updateUrl = {
    release: `https://github.com/${RELEASE_REPO}/releases/latest/download/goodtwitter2.user.js`,
    test: `https://raw.githubusercontent.com/${RELEASE_REPO}/${TEST_BRANCH}/goodtwitter2.test.user.js`,
    local: null,
}[mode]

const script = readFileSync(`${DIST}/goodtwitter2.user.js`, "utf8")
// the inline source map is not needed in the bundle and makes up about half of the stylesheet
const css = readFileSync(`${DIST}/goodtwitter2.style.css`, "utf8")
    .replace(/\s*\/\*# sourceMappingURL=[^*]*\*\/\s*$/, "")
const i18nSource = readFileSync(`${DIST}/goodtwitter2.i18n.js`, "utf8")

// The i18n build is one long line; re-emit the strings indented so the bundle stays readable.
const i18nWindow: { i18n?: unknown } = {}
new Function("window", i18nSource)(i18nWindow)
if (!i18nWindow.i18n)
    throw new Error("i18n strings not found")
const i18n = `(() => { window.i18n = ${JSON.stringify(i18nWindow.i18n, null, 4)} })();`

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

if (updateUrl) {
    headerLines = headerLines
        .map(line => line.replace(/^(\/\/ @homepage\s+).*$/, `$1https://github.com/${RELEASE_REPO}`))
    const last = headerLines.at(-1) === "" ? headerLines.length - 1 : headerLines.length
    headerLines.splice(last, 0,
        `// @updateURL     ${updateUrl}`,
        `// @downloadURL   ${updateUrl}`)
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
