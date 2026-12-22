/**
 * Builds the release files of this fork in the same layout as the upstream
 * releases: goodtwitter2.user.js, goodtwitter2.style.css and goodtwitter2.i18n.js.
 *
 * The stylesheet and the i18n strings are loaded with @resource / @require
 * from the release of this fork with the same version (tag v<version>), so
 * all three files have to be uploaded to that release.
 *
 * Unlike upstream, the css is not minified (run with GT2_READABLE_CSS=1, see
 * rollup.config.js) and the i18n strings are indented, so that the changes
 * between two releases can be read in a plain diff.
 *
 * Usage: bun tools/build/release.ts <suffix>
 * Output: dist/release/
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import pkg from "../../package.json" with { type: "json" }

const DIST = "dist"
const OUT = `${DIST}/release`
const RELEASE_REPO = "run-jp/GoodTwitter2"

const suffix = process.argv[2]
if (!suffix)
    throw new Error("usage: release.ts <suffix>")
if (!process.env.GT2_READABLE_CSS)
    throw new Error("build with GT2_READABLE_CSS=1 (bun run build:release)")

// date versions: <package version>-run.YYYY.MM.DD.NN (NN = build of the day).
// Tampermonkey compares only the first number after "run." as a number and the
// rest as text, so month, day and NN must always have two digits.
if (/^\d{4}\./.test(suffix) && !/^\d{4}\.\d{2}\.\d{2}\.\d{2}$/.test(suffix))
    throw new Error(`date versions must be YYYY.MM.DD.NN with two-digit MM, DD and NN: ${suffix}`)
const version = /^\d{4}\./.test(suffix) ? `${pkg.version}-run.${suffix}` : `${pkg.version}-${suffix}`
const download = `https://github.com/${RELEASE_REPO}/releases/download/v${version}`
const latest = `https://github.com/${RELEASE_REPO}/releases/latest/download/goodtwitter2.user.js`

// userscript: point the header to this fork
let script = readFileSync(`${DIST}/goodtwitter2.user.js`, "utf8")
const headerEnd = script.indexOf("// ==/UserScript==")
if (headerEnd < 0)
    throw new Error("userscript header not found")

const header = script.slice(0, headerEnd)
    .split("\n")
    .filter(line => !/^\/\/ @(updateURL|downloadURL)\s/.test(line))
    .map(line => line
        .replace(/^(\/\/ @version\s+).*$/, `$1${version}`)
        .replace(/^(\/\/ @homepage\s+).*$/, `$1https://github.com/${RELEASE_REPO}`)
        .replace(/^(\/\/ @require\s+).*\/(goodtwitter2\.i18n\.js)$/, `$1${download}/$2`)
        .replace(/^(\/\/ @resource\s+css\s+).*\/(goodtwitter2\.style\.css)$/, `$1${download}/$2`))
const last = header.at(-1) === "" ? header.length - 1 : header.length
header.splice(last, 0,
    `// @updateURL     ${latest}`,
    `// @downloadURL   ${latest}`)

let body = script.slice(headerEnd)

// the new UI stylesheet is bundled as a string; emit it as a multi-line template literal
let converted = 0
body = body.replace(/(var css_\w+ = )("(?:[^"\\]|\\.)*");/g, (_, decl: string, literal: string) => {
    converted++
    const css = (JSON.parse(literal) as string)
        .replace(/\\/g, "\\\\")
        .replace(/`/g, "\\`")
        .replace(/\$\{/g, "\\${")
    return `${decl}\`${css}\`;`
})
if (converted == 0)
    throw new Error("bundled stylesheet string not found")

script = header.join("\n") + body
for (const url of [`${download}/goodtwitter2.i18n.js`, `${download}/goodtwitter2.style.css`])
    if (!script.includes(url))
        throw new Error(`header does not reference ${url}`)

// stylesheet: the inline source map is one huge line that changes with every build
const css = readFileSync(`${DIST}/goodtwitter2.style.css`, "utf8")
    .replace(/\s*\/\*# sourceMappingURL=[^*]*\*\/\s*$/, "\n")

// i18n: the build is one long line; re-emit the strings indented
const i18nWindow: { i18n?: unknown } = {}
new Function("window", readFileSync(`${DIST}/goodtwitter2.i18n.js`, "utf8"))(i18nWindow)
if (!i18nWindow.i18n)
    throw new Error("i18n strings not found")
const i18n = `(() => { window.i18n = ${JSON.stringify(i18nWindow.i18n, null, 4)} })();\n`

mkdirSync(OUT, { recursive: true })
writeFileSync(`${OUT}/goodtwitter2.user.js`, script)
writeFileSync(`${OUT}/goodtwitter2.style.css`, css)
writeFileSync(`${OUT}/goodtwitter2.i18n.js`, i18n)
console.log(`wrote ${OUT}/ (${version})`)
