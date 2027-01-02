import { initializeLinkCardHighlight } from "./component/link-cards"
import { isLoggedIn, waitForElements } from "./util/util"
import { Settings } from "./util/settings"
import { initializeStyle } from "./style"
import { initializeInlineTranslation } from "./component/translation"
import { overrideFunctions } from "./util/overrides"
import { initializeLocation } from "./util/location"
import "./util/extension"
import "../style/main.scss"
import { globalLogger } from "./util/logger"
import { initializeNavbar } from "./component/navbar"
import { initializeMoreTrends } from "./component/more-trends"
import { initializeSidebar } from "./component/sidebar"
import { initializeSidebarOrder } from "./component/sidebar-order"
import { watchForTweets } from "./util/timeline"
import { addResizeHandler, addScrollHandler, addVisibilityChangeHandler } from "./util/responsive"
import { initializeProfile } from "./component/profile"
import { initializeNewUi, isNewUi } from "./new-ui"
import { applyClassicTrendsTitle } from "./util/trends-title"
import { addUiIndicatorToFooter } from "./util/ui-indicator"


(() => {
    // do not execute on these pages
    if (!isLoggedIn() && location.pathname == "") return

    // the new x.com web app has a different structure, see ./new-ui
    if (isNewUi()) {
        initializeNewUi()
        return
    }

    // add settings to body
    Settings.setAllInDom()
    globalLogger.debug("set all settings in the dom")

    // basic
    overrideFunctions()
    initializeLocation()
    watchForTweets()

    // styling
    initializeStyle()

    // components
    initializeInlineTranslation()
    initializeLinkCardHighlight()
    initializeNavbar()
    initializeSidebar()
    initializeSidebarOrder()
    initializeMoreTrends()
    applyClassicTrendsTitle()
    initializeProfile()
    waitForElements(`nav:has(a[href*="/tos"]):not(:has(.gt2-ui-indicator))`, () => addUiIndicatorToFooter(false), { waitOnce: false })

    // handlers
    addScrollHandler()
    addResizeHandler()
    addVisibilityChangeHandler()
})()
