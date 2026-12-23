import { Logger } from "../util/logger"
import { Settings } from "../util/settings"
import { keepAlive } from "./keep-alive"


const _logger = new Logger("new-ui", "fonts")


/**
 * Sets the font chosen in the GT2 settings as `--font-family-override` on <html>.
 * The app may render <html> again, which drops the inline style, so it is restored.
 * @option fontOverride
 */
export function initializeNewUiFont(): void {
    keepAlive(() => {
        if (!Settings.get("fontOverride"))
            return
        const fontOverride = Settings.get("fontOverrideValue")
        const root = document.documentElement
        if (root.style.getPropertyValue("--font-family-override") != fontOverride) {
            root.style.setProperty("--font-family-override", fontOverride)
            _logger.debug(`set --font-family-override to "${fontOverride}"`)
        }
    })
}
