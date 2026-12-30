import { Logger } from "../util/logger"
import { Settings } from "../util/settings"
import { getFiber } from "../util/react-util"
import { keepAlive } from "./keep-alive"
import { onNewUiLocationChange } from "./location"


const _logger = new Logger("new-ui", "timeline")


/**
 * Switches the home timeline to "Following" each time the home page is opened.
 * The user can still switch back to "For you" afterwards.
 * @option forceLatest
 */
export function initializeNewUiLatestTweets(): void {
    let stop: () => void = null
    onNewUiLocationChange(pathname => {
        stop?.()
        stop = null
        if (pathname != "/home" || !Settings.get("forceLatest"))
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
 * Marks the "Discover more" section of the tweet page, which is hidden by css.
 *
 * The section is a single row of the list of replies. Nothing in the DOM tells it apart
 * from the other rows, but React's key of the row is the entry id of the timeline.
 * The rows are marked even when the option is off, so that toggling it has an effect right away.
 * @option hideMoreTweets
 */
export function initializeNewUiHideMoreTweets(): void {
    keepAlive(() => {
        if (document.documentElement.dataset.gt2Page != "tweet")
            return

        for (const row of Array.from(document.querySelectorAll<HTMLElement>("main li[data-index]"))) {
            const isMoreTweets = getEntryId(row)?.startsWith("tweetdetailrelatedtweets") ?? false
            if (row.hasAttribute("data-gt2-more-tweets") == isMoreTweets)
                continue
            row.toggleAttribute("data-gt2-more-tweets", isMoreTweets)
            _logger.debug(isMoreTweets ? `marked the "discover more" section` : "row is no longer marked")
        }
    })
}


/**
 * Marks the "Relevant people" between the tweets of a news story, which are hidden by css.
 * Like the "Discover more" section, only the entry id tells them apart from other rows.
 * @option hideRelevantPeople
 */
export function initializeNewUiHideRelevantPeople(): void {
    keepAlive(() => {
        if (!location.pathname.startsWith("/i/trending/"))
            return

        for (const row of Array.from(document.querySelectorAll<HTMLElement>("main li[data-index]"))) {
            const isRelevantPeople = getEntryId(row)?.startsWith("trends-accounts-") ?? false
            if (row.hasAttribute("data-gt2-relevant-people") != isRelevantPeople)
                row.toggleAttribute("data-gt2-relevant-people", isRelevantPeople)
        }
    })
}


/**
 * Gets the timeline entry id of a row of a timeline.
 * @param row the row (li[data-index])
 */
function getEntryId(row: Element): string {
    let fiber = getFiber(row)
    // the key is on the component around the row
    for (let i = 0; fiber && i < 4; i++, fiber = fiber.return) {
        if (typeof fiber.key == "string")
            return fiber.key
    }
    return null
}


/**
 * Marks the ads in timelines, replies and trends, which are hidden by css.
 * Has to be initialized before the sidebar, which copies the marked trends.
 *
 * The label of an ad is only a localized text, but the component around the tweet has
 * the data of the ad (`promotion`), which is null for all other tweets.
 * The tweets are marked even when the option is off, so that toggling it has an effect right away.
 * @option hideAds
 */
export function initializeNewUiHideAds(): void {
    keepAlive(() => {
        for (const article of Array.from(document.querySelectorAll("main li[data-index] article"))) {
            const row = article.closest("li[data-index]")
            // a row can also hold a conversation or a list of tweets, of which only the ad has to go
            const target = row.querySelectorAll("article").length == 1
                ? row
                : article.closest("[role=article]") ?? article
            markAd(target, isAd(article))
        }

        // trends in the sidebar and on the explore page (with the big ad on top)
        for (const trend of Array.from(document.querySelectorAll(`aside section [data-href], main li[data-index]:not(:has(article)) [data-href]`))) {
            const row = trend.closest("main li[data-index]")
            markAd(row?.querySelectorAll("[data-href]").length == 1 ? row : trend, isPromotedTrend(trend))
        }
    })
}


function markAd(element: Element, ad: boolean): void {
    if (element.hasAttribute("data-gt2-ad") != ad)
        element.toggleAttribute("data-gt2-ad", ad)
}


/**
 * Checks whether a tweet is an ad.
 * @param article the tweet
 */
function isAd(article: Element): boolean {
    let fiber = getFiber(article)
    // the components of the tweet are at most 10 levels above
    for (let i = 0; fiber && i < 14; i++, fiber = fiber.return) {
        if (fiber.memoizedProps?.promotion)
            return true
    }
    return false
}


/**
 * Checks whether a trend is an ad, by the data the app has loaded.
 * The icon next to "Promoted" is not enough: it may be missing, e.g. when the user blocked the advertiser.
 * @param trend the element of the trend
 */
function isPromotedTrend(trend: Element): boolean {
    try {
        let source: any = null
        let fiber = getFiber(trend)
        // the trend and its timeline item are 3 and 4 levels above
        for (let i = 0; fiber && i < 7; i++, fiber = fiber.return) {
            const props = fiber.memoizedProps
            for (const id of [props?.trend?.__id, props?.eventSummary?.__id, props?.item?.__id]) {
                if (!id)
                    continue
                source ??= getRelaySource(trend)
                const record = source?.get(id)
                const info = source?.get(record?.client_event_info?.__ref)
                if (record?.promoted_metadata || [info?.component, info?.element].some(e => e?.startsWith("promoted")))
                    return true
            }
        }
    } catch (e) {
        _logger.error("couldn't read the data of a trend", e)
    }
    return false
}


/** The row above a translated text: icon, "Translated from …" and the "Show original" button. */
const TRANSLATED_ROW = "main article div.gap-1:has(> span > svg) > span + span + button"

/**
 * Keeps the "Show translation" button of tweets that the user switched back to the original.
 *
 * The button for translating by hand is hidden by css. After pressing "Show original" on an
 * automatically translated tweet, X shows the very same button, which has to stay.
 * This is remembered even when the option is off, in case it is turned on later.
 * @option hideTranslateTweetButton
 */
export function initializeNewUiHideTranslateButton(): void {
    document.addEventListener("click", event => {
        (event.target as Element).closest?.(TRANSLATED_ROW)
            ?.closest("[data-slot=embedded-tweet-frame], article")
            .setAttribute("data-gt2-show-translate-button", "")
    }, true)
}


/** The kinds of content warnings, in the order of the bits of `showMediaWithContentWarningsSel`. */
const CONTENT_WARNINGS = ["adult_content", "graphic_violence", "other"]

/**
 * Shows media with content warnings, by pressing the "Show" button of the cover once.
 * The cover is not only a style: the media below it is inert until it is revealed.
 * Media that needs an age verification has a link instead of the button and stays covered.
 * When the option (or a kind of warning) is turned off, the media shown by it is covered again.
 * @option showMediaWithContentWarnings
 */
export function initializeNewUiMediaWithContentWarnings(): void {
    // covers that were handled, so that media hidden again by the user stays hidden
    let handled = new WeakSet<Element>()
    // the kinds of warnings to show, null when the option is off
    let selected: number = null

    const isSelected = (media: Element) => {
        const score = selected == 7 ? 0 : getContentWarnings(media)
        return (score & selected) == score
    }

    keepAlive(() => {
        const current = Settings.get("showMediaWithContentWarnings")
            ? Settings.get("showMediaWithContentWarningsSel") as number
            : null
        if (current !== selected) {
            selected = current
            handled = new WeakSet()
            for (const wrapper of Array.from(document.querySelectorAll("[data-gt2-shown-media]"))) {
                if (selected != null && isSelected(wrapper)) {
                    handled.add(wrapper)
                    continue
                }
                wrapper.removeAttribute("data-gt2-shown-media")
                // shown media has the "Hide" button in the last child instead of the cover
                if (!wrapper.querySelector(".blur-2xl[inert]") && wrapper.childElementCount > 1)
                    wrapper.lastElementChild.querySelector<HTMLElement>("button")?.click()
            }
        }

        // media tab of profiles: the covers have no button and nothing is inert, so css is enough
        for (const media of Array.from(document.querySelectorAll("main .blur-2xl:not([inert])"))) {
            const show = selected != null && isSelected(media)
            if (media.parentElement.hasAttribute("data-gt2-show-media") != show)
                media.parentElement.toggleAttribute("data-gt2-show-media", show)
        }

        if (selected == null)
            return

        // wrapper > (div > blurred media) + (cover with the button)
        for (const media of Array.from(document.querySelectorAll(":is(main, [role=dialog]) .blur-2xl[inert]"))) {
            const wrapper = media.parentElement.parentElement
            const button = media.parentElement.nextElementSibling?.querySelector<HTMLElement>("button")
            // before hydration, clicks have no effect
            if (!button || handled.has(wrapper) || !getFiber(button))
                continue
            handled.add(wrapper)

            if (!isSelected(media))
                continue
            wrapper.setAttribute("data-gt2-shown-media", "")
            button.click()
            _logger.debug("showed media with a content warning")
        }
    })
}


/**
 * Gets the content warnings of the media of a tweet, as a bit mask (see `CONTENT_WARNINGS`).
 * @param media an element in the media of the tweet
 */
function getContentWarnings(media: Element): number {
    try {
        const source = getRelaySource(media)
        let fiber = getFiber(media)
        while (fiber && !fiber.memoizedProps?.tweet?.__id)
            fiber = fiber.return
        const tweet = fiber && source?.get(fiber.memoizedProps.tweet.__id)
        const mediaIds = Array.from<string>(tweet?.media_entities2?.__refs ?? [])

        let score = 0
        for (const id of mediaIds) {
            const warning = source.get(source.get(id)?.sensitive_media_warning?.__ref)
            CONTENT_WARNINGS.forEach((name, i) => {
                if (warning?.[name])
                    score |= 1 << i
            })
        }
        // x.com calls media without a specific warning "sensitive content", too
        return score || 1 << CONTENT_WARNINGS.indexOf("other")
    } catch (e) {
        _logger.error("couldn't read the content warnings", e)
        return 7
    }
}


/**
 * Replaces t.co links with the urls they point to.
 *
 * Links in the tweet text carry the full url in their title. Link cards do not,
 * nor do some tweet texts and profile bios, so their urls are read from the app's
 * Relay store, which holds the url entities of the loaded data. No requests are made.
 * When the option is turned off, the t.co links are put back.
 * @option expandTcoShortlinks
 */
export function initializeNewUiTcoExpansion(): void {
    const urls = new Map<string, string>()
    const expanded = new WeakMap<Element, { from: string, to: string }>()
    let lastRead = 0

    keepAlive(() => {
        if (!Settings.get("expandTcoShortlinks")) {
            for (const anchor of Array.from(document.querySelectorAll("a[data-gt2-expanded]"))) {
                const link = expanded.get(anchor)
                // the app may have reused the element for another link
                if (link && anchor.getAttribute("href") == link.to)
                    anchor.setAttribute("href", link.from)
                anchor.removeAttribute("data-gt2-expanded")
            }
            return
        }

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
            expanded.set(anchor, { from: anchor.getAttribute("href"), to: url })
            anchor.setAttribute("data-gt2-expanded", "")
            anchor.setAttribute("href", url)
        }
    })
}


let _relayEnvironment: any = null

/**
 * Gets the data the app has loaded (the record source of its Relay store).
 * @param element any element rendered by the app, used to find the store
 */
export function getRelaySource(element: Element): any {
    if (!_relayEnvironment) {
        for (let fiber = getFiber(element); fiber && !_relayEnvironment; fiber = fiber.return) {
            const value = fiber.memoizedProps?.value
            // the context of react-relay ({ environment, getEnvironmentForActor })
            if (value && typeof value == "object" && "getEnvironmentForActor" in value
                && typeof value.environment?.getStore == "function")
                _relayEnvironment = value.environment
        }
        if (!_relayEnvironment) {
            _logger.debug("relay environment not found")
            return null
        }
    }
    return _relayEnvironment.getStore().getSource()
}


/**
 * Collects the url entities (t.co url → full url) from the app's Relay store.
 * @param element any element rendered by the app, used to find the store
 * @param urls the map to fill
 */
function readUrlEntities(element: Element, urls: Map<string, string>): void {
    try {
        const source = getRelaySource(element)
        if (!source)
            return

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
