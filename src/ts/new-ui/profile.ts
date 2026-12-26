import { Logger } from "../util/logger"
import { getFiber } from "../util/react-util"
import { Settings } from "../util/settings"
import { getPageType, onNewUiLocationChange } from "./location"


const _logger = new Logger("new-ui", "profile")

/** How long to wait for the tabs of a profile. */
const TABS_TIMEOUT = 8000


/**
 * Opens the media tab when a profile page is visited.
 * The other tabs stay reachable: it runs again only after leaving the profile,
 * and not when coming back with the back button.
 * @option profileMediaRedirect
 */
export function initializeNewUiProfileMediaRedirect(): void {
    if (!Settings.get("profileMediaRedirect"))
        return

    let lastProfile: string = null
    let stop: () => void = null
    onNewUiLocationChange((pathname, traversed) => {
        stop?.()
        stop = null

        // dialogs and photos open over the profile
        const [name, tab] = pathname.split("/").filter(p => p.length > 0)
        if (["compose", "settings"].includes(name) || ["photo", "header_photo"].includes(tab))
            return

        const profile = getPageType(pathname) == "profile" ? name.toLowerCase() : null
        const isNewVisit = profile != null && profile != lastProfile && !traversed
        lastProfile = profile
        if (!isNewVisit || tab)
            return

        // the tabs may appear later, and clicks have no effect before hydration
        let lastClick = 0
        const trySwitch = () => {
            const mediaTab = findMediaTab()
            // pressing the selected tab opens its menu (photos, videos, ...)
            if (!mediaTab || mediaTab.getAttribute("aria-selected") == "true" || Date.now() - lastClick < 1000)
                return
            lastClick = Date.now()
            mediaTab.click()
            _logger.debug("redirected to the media tab")
        }
        const observer = new MutationObserver(trySwitch)
        observer.observe(document.documentElement, { childList: true, subtree: true })
        const timeout = setTimeout(() => stop?.(), TABS_TIMEOUT)
        stop = () => {
            observer.disconnect()
            clearTimeout(timeout)
        }
        trySwitch()
    })
}


/**
 * Finds the media tab of a profile. It is a button without a url, and its text depends on the
 * language, so it is recognized by the value of React's tab component.
 */
function findMediaTab(): HTMLElement {
    return Array.from(document.querySelectorAll<HTMLElement>("main [role=tab]")).find(tab => {
        for (let fiber = getFiber(tab); fiber; fiber = fiber.return) {
            if (fiber.memoizedProps?.role == "tablist")
                return false
            if (typeof fiber.memoizedProps?.value == "string")
                return fiber.memoizedProps.value == "media"
        }
        return false
    })
}
