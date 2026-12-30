import { MAX_MAIN_WIDTH, MIN_MAIN_WIDTH } from "../constants"
import { Settings } from "./settings"


/**
 * Puts the entered width of the main column on <html>, where the stylesheets read it
 * (style/common/main-width.scss). Cheap and idempotent, so that the new UI can restore it
 * when the app renders <html> again.
 * @option widerMain
 */
export function applyMainWidth(): void {
    const root = document.documentElement
    const entered = parseFloat(Settings.get("widerMainWidth")) || MIN_MAIN_WIDTH
    const width = `${Math.min(Math.max(entered, MIN_MAIN_WIDTH), MAX_MAIN_WIDTH)}px`
    if (root.style.getPropertyValue("--gt2-wider-main-width") != width)
        root.style.setProperty("--gt2-wider-main-width", width)
}


/**
 * Applies the entered width now and whenever it changes.
 * @option widerMain
 */
export function initializeMainWidth(): void {
    applyMainWidth()
    Settings.onChange(key => {
        if (key == "widerMainWidth")
            applyMainWidth()
    })
}
