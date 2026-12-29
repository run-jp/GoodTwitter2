import { Logger } from "./logger"
import { pageView } from "./react-util"
import { Settings } from "./settings"


const _logger = new Logger("paywall")


/**
 * Closes the full screen ad for the paid plans that x.com opens by itself after the page was loaded.
 * Has to run on every location change.
 *
 * It is the normal sign-up dialog, opened by a navigation of the app. The history entry says
 * where it was opened from, so the dialog still works when the user opens it.
 * @option hideAds
 * @returns true if the ad was opened and is being closed
 */
export function closePaywallOnLoad(): boolean {
    if (location.pathname != "/i/premium_sign_up" || !Settings.get("hideAds"))
        return false

    // new ui: { referring_page }, classic ui: { key, state: { referring_page } }
    const state = pageView(history).state
    if ((state?.state?.referring_page ?? state?.referring_page) != "web_app_load")
        return false

    // the dialog may be rendered for a moment, so it is hidden by css until it is gone
    const root = document.documentElement
    root.setAttribute("data-gt2-closing-paywall", "")
    setTimeout(() => root.removeAttribute("data-gt2-closing-paywall"), 1000)
    history.back()
    _logger.debug("closed the ad for the paid plans")
    return true
}
