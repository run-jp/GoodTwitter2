import { Logger } from "../util/logger"
import { Settings } from "../util/settings"
import { onNewUiLocationChange } from "./location"


const _logger = new Logger("new-ui", "timeline")


/**
 * Switches the home timeline to "Following" each time the home page is opened.
 * The user can still switch back to "For you" afterwards.
 * @option forceLatest
 */
export function initializeNewUiLatestTweets(): void {
    if (!Settings.get("forceLatest"))
        return

    let stop: () => void = null
    onNewUiLocationChange(pathname => {
        stop?.()
        stop = null
        if (pathname != "/home")
            return

        // The tabs may be rendered on the server and become interactive only after
        // hydration, which also resets them. So keep switching for a few seconds,
        // until the user picks a tab themselves.
        const selector = "main [role=tablist] > [role=tab][data-pinned-timeline=following]"
        let lastClick = 0
        const trySwitch = () => {
            const tab = document.querySelector<HTMLElement>(selector)
            if (!tab || tab.getAttribute("aria-selected") == "true" || Date.now() - lastClick < 300)
                return
            lastClick = Date.now()
            tab.click()
            _logger.debug("switched to the following timeline")
        }
        const onUserInput = (event: Event) => {
            if ((event.target as Element).closest?.("main [role=tablist]"))
                stop?.()
        }
        const observer = new MutationObserver(trySwitch)
        observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-selected"] })
        document.addEventListener("pointerdown", onUserInput, true)
        document.addEventListener("keydown", onUserInput, true)
        const timeout = setTimeout(() => stop?.(), 8000)
        stop = () => {
            observer.disconnect()
            document.removeEventListener("pointerdown", onUserInput, true)
            document.removeEventListener("keydown", onUserInput, true)
            clearTimeout(timeout)
            stop = null
        }
        trySwitch()
    })
}
