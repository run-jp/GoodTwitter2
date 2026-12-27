import { Logger } from "./logger"
import { Settings } from "./settings"


const _logger = new Logger("util", "font")

/** Generic font families, which must not be quoted. */
const GENERIC_FAMILIES = [
    "serif", "sans-serif", "monospace", "cursive", "fantasy", "math", "emoji", "fangsong",
    "system-ui", "ui-serif", "ui-sans-serif", "ui-monospace", "ui-rounded"
]


/** The widest outline in px; text is hard to read with a wider one. */
const MAX_STROKE = 2


/**
 * Gets a CSS font-family list from the names entered in the settings.
 * Names are quoted, because some are not valid without quotes ("M PLUS 1p").
 * @param names the names, separated by commas
 * @returns the list, or an empty string if there is no name
 */
function getFontFamily(names: string): string {
    return names
        .split(",")
        .map(name => name.replace(/["'\\;{}]/g, "").trim())
        .filter(name => name.length > 0)
        .map(name => GENERIC_FAMILIES.includes(name.toLowerCase()) ? name : `"${name}"`)
        .join(", ")
}


/**
 * Puts the chosen font on <html>, where the stylesheets read it (style/common/font-setting.scss).
 * Cheap and idempotent, so that the new UI can restore it when the app renders <html> again.
 * @option font
 */
export function applyFont(): void {
    const root = document.documentElement
    const font = Settings.get("font")
    if (root.getAttribute("data-gt2-font") != font) {
        root.setAttribute("data-gt2-font", font)
        _logger.debug(`set font to "${font}"`)
    }

    const custom = font == "custom" ? getFontFamily(Settings.get("fontOverrideValue")) : ""
    if (root.style.getPropertyValue("--font-family-custom") != custom) {
        if (custom)
            root.style.setProperty("--font-family-custom", custom)
        else
            root.style.removeProperty("--font-family-custom")
    }

    // @option fontStroke
    const width = parseFloat(Settings.get("fontStrokeValue"))
    const stroke = `${Math.min(Math.max(width || 0, 0), MAX_STROKE)}px`
    if (root.style.getPropertyValue("--font-stroke") != stroke)
        root.style.setProperty("--font-stroke", stroke)
}


/**
 * Applies the chosen font now and whenever the setting changes.
 * @option font
 */
export function initializeFont(): void {
    applyFont()
    Settings.onChange(key => {
        if (key == "font" || key == "fontOverrideValue" || key == "fontStrokeValue")
            applyFont()
    })
}
