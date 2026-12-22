import { Logger } from "../util/logger"
import { Settings } from "../util/settings"
import { pageView } from "../util/react-util"
import { keepAlive } from "./keep-alive"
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


/**
 * Replaces t.co links with the urls they point to.
 *
 * Links in the tweet text carry the full url in their title. Link cards do not,
 * nor do some tweet texts and profile bios, so their urls are read from the app's
 * Relay store, which holds the url entities of the loaded data. No requests are made.
 * @option expandTcoShortlinks
 */
export function initializeNewUiTcoExpansion(): void {
    if (!Settings.get("expandTcoShortlinks"))
        return

    const urls = new Map<string, string>()
    let lastRead = 0

    keepAlive(() => {
        const anchors = document.querySelectorAll<HTMLAnchorElement>(`a[href^="https://t.co/"]`)
        if (!anchors.length)
            return

        for (const anchor of Array.from(anchors)) {
            const tcoUrl = anchor.getAttribute("href").split("?")[0]
            let url = /^https?:\/\//.test(anchor.title) ? anchor.title : urls.get(tcoUrl)

            // read the store again for links of newly loaded tweets, at most once a second
            if (!url && Date.now() - lastRead > 1000) {
                lastRead = Date.now()
                readUrlEntities(anchor, urls)
                url = urls.get(tcoUrl)
            }
            if (!url)
                continue

            _logger.debug("expanded", tcoUrl, "to", url)
            anchor.setAttribute("href", url)
        }
    })
}


let _relayEnvironment: any = null

/**
 * Collects the url entities (t.co url → full url) from the app's Relay store.
 * @param element any element rendered by the app, used to find the store
 * @param urls the map to fill
 */
function readUrlEntities(element: Element, urls: Map<string, string>): void {
    try {
        if (!_relayEnvironment) {
            const el: any = pageView(element)
            const fiberKey = Object.keys(el).find(k => k.startsWith("__reactFiber$"))
            let fiber = fiberKey ? el[fiberKey] : null
            while (fiber && !_relayEnvironment) {
                const value = fiber.memoizedProps?.value
                // the context of react-relay ({ environment, getEnvironmentForActor })
                if (value && typeof value == "object" && "getEnvironmentForActor" in value
                    && typeof value.environment?.getStore == "function")
                    _relayEnvironment = value.environment
                fiber = fiber.return
            }
            if (!_relayEnvironment) {
                _logger.debug("relay environment not found")
                return
            }
        }

        const source = _relayEnvironment.getStore().getSource()
        // url entities of tweets, link cards (entity_set) and profile bios
        for (const id of Array.from<string>(source.getRecordIDs())) {
            if (!id.includes(":url"))
                continue
            const record = source.get(id)
            if (typeof record?.url == "string" && typeof record?.expanded_url == "string")
                urls.set(record.url, record.expanded_url)
        }
    } catch (e) {
        _logger.error("couldn't read the url entities", e)
    }
}
