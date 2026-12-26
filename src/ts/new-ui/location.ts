import { Logger } from "../util/logger"
import { keepAlive } from "./keep-alive"


const _logger = new Logger("new-ui", "location")

/** `traversed` is set when the page was reached with the back / forward buttons. */
type LocationListener = (pathname: string, traversed: boolean) => void

const _listeners: LocationListener[] = []
const OVERLAY_PAGE_TYPES = ["compose", "settings"]
let _lastPathname: string = null


/**
 * Registers a callback that runs on every client side navigation (and once right away).
 * @param listener the callback
 */
export function onNewUiLocationChange(listener: LocationListener): void {
    _listeners.push(listener)
    if (_lastPathname != null)
        listener(_lastPathname, false)
}


/**
 * Watches for client side navigations.
 *
 * The userscript may run in an isolated world, where overriding `history.pushState`
 * does not catch the page's own navigations. The Navigation API sees them from any world.
 * Browsers without it fall back to checking the url every 500ms.
 */
export function initializeNewUiLocation(): void {
    const check = (event?: Event) => {
        if (location.pathname == _lastPathname)
            return
        _lastPathname = location.pathname
        _logger.info(`location change: ${location.pathname} (${getPageType(location.pathname)})`)
        _listeners.forEach(l => l(location.pathname, (event as any)?.navigationType == "traverse"))
    }

    // the page type lives on <html>, which the app may render again
    // dialogs such as compose or settings open over the previous page, so that page keeps its type
    let pageType: string = null
    keepAlive(() => {
        const type = getPageType(location.pathname)
        if (!OVERLAY_PAGE_TYPES.includes(type) || pageType == null)
            pageType = type
        if (document.documentElement.dataset.gt2Page != pageType)
            document.documentElement.dataset.gt2Page = pageType
    })

    const navigation = (window as any).navigation
    if (navigation) {
        navigation.addEventListener("currententrychange", check)
    } else {
        window.addEventListener("popstate", check)
        setInterval(() => check(), 500)
    }
    keepAlive(() => check())
    check()
}


/**
 * Gets a rough page type from a pathname.
 * @param pathname the pathname
 * @returns the page type
 */
export function getPageType(pathname: string): string {
    const parts = pathname.split("/").filter(p => p.length > 0)
    if (parts.length == 0)
        return "root"

    switch (parts[0]) {
        case "home": return "home"
        case "explore": return "explore"
        case "search": return "search"
        case "notifications": return "notifications"
        case "messages": return "messages"
        case "settings": return "settings"
        case "compose": return "compose"
        case "i":
            if (parts[1] == "chat") return "messages"
            if (parts[1] == "bookmarks") return "bookmarks"
            if (parts[1] == "lists") return "lists"
            return "other"
    }

    if (parts[1] == "status")
        return "tweet"
    if (parts.length == 1 || ["with_replies", "reposts", "media", "likes", "highlights", "articles"].includes(parts[1]))
        return "profile"
    return "other"
}
