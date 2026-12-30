import { onPage } from "./location.page"
import { Logger } from "./logger"
import { getFiber, getReactPropByName } from "./react-util"
import { Settings } from "./settings"
import { getTweetData } from "./tweet"
import { expandTcoShortlink, waitForElements } from "./util"


const _logger = new Logger("timeline")


let _stopLatestTweets: AbortController = null

/**
 * Enables the "Latest Tweets" timeline mode.
 * Has to be called on every location change, so that it stops after leaving the home page.
 * @option forceLatest
 */
export function enableLatestTweets(): void {
    _stopLatestTweets?.abort()
    _stopLatestTweets = null
    if (!onPage(["home"]) || !Settings.get("forceLatest"))
        return

    // The previous page may still be shown. The tabs of other pages (e.g. of the notifications)
    // are links, those of the home page are not.
    _stopLatestTweets = new AbortController()
    waitForElements(`[data-testid=primaryColumn] > :first-child > :first-child nav [role=presentation]:nth-child(2) > [role=tab]:not([href])`, tab => {
        // no longer needed, or it would take the user back after choosing another tab
        _stopLatestTweets?.abort()
        if (tab.getAttribute("aria-selected") == "false")
            tab.click()
    }, { signal: _stopLatestTweets.signal })
}


/**
 * Actions to execute when a new tweet is added to the DOM.
 */
export function watchForTweets(): void {
    // these check their settings themselves, so that changes work without a reload
    expandTweetTcoShortlinks()
    hideMoreTweets()
    markPromotedTrends()
    markRelevantPeople()
}


/**
 * Expands t.co shortlinks in a tweet element.
 * @option expandTcoShortlinks
 */
function expandTweetTcoShortlinks(): void {
    const selector = `
        article[data-testid=tweet] a[href^="http://t.co"],
        article[data-testid=tweet] a[href^="https://t.co"]`
    waitForElements(selector, expandTweetTcoShortlink, { waitOnce: false })
}


/**
 * Expands a t.co shortlink in a tweet element.
 * @param anchor the t.co shortlink DOM element
 */
function expandTweetTcoShortlink(anchor: Element): void {
    if (!Settings.get("expandTcoShortlinks"))
        return

    const tweetArticle = anchor.closest(`article[data-testid=tweet]`)

    const tweet = getTweetData(tweetArticle)
    if (!tweet)
        return

    // long tweets may have their links in note_tweet only
    const urls = (tweet.entities.urls ?? []).concat(tweet.note_tweet?.entity_set?.urls || [])
    expandTcoShortlink(anchor, urls)
}


/**
 * Marks the trends that are ads, and the big ad of the explore page. They are hidden by css.
 *
 * The icon next to "Promoted" is not enough: x.com leaves it out when the user blocked the
 * advertiser, but still shows the ad. The data of the timeline entry tells it in any case.
 * The trends are marked even when the option is off, so that toggling it has an effect right away.
 * @option hideAds
 */
function markPromotedTrends(): void {
    // not with waitForElements: it hands every element to one caller only, and the
    // sidebar needs the trends, too
    const mark = () => {
        document.querySelectorAll("[data-testid=trend], [data-testid=eventHero]").forEach(trend => {
            const ad = isPromotedTrend(trend)
            if (trend.hasAttribute("data-gt2-ad") != ad)
                trend.toggleAttribute("data-gt2-ad", ad)
        })
    }
    new MutationObserver(mark).observe(document.documentElement, { childList: true, subtree: true })
    mark()
}


/**
 * Checks whether a trend is an ad, by the data of its timeline entry.
 * @param trend the element of the trend
 */
function isPromotedTrend(trend: Element): boolean {
    let fiber = getFiber(trend)
    // the entry is about 10 levels above
    for (let i = 0; fiber && i < 20 && !fiber.memoizedProps?.entry; i++)
        fiber = fiber.return

    const entry = fiber?.memoizedProps?.entry
    const info = entry?.itemMetadata?.clientEventInfo
    return !!(entry?.content?.promoted_metadata || entry?.content?.promotedMetadata)
        || [info?.component, info?.element].some(e => !!e?.startsWith("promoted"))
}


/**
 * Removes the tweets of the "More tweets" section below a tweet.
 * @option hideMoreTweets
 */
function hideMoreTweets(): void {
    waitForElements(`[data-testid=cellInnerDiv]`, cell => {
        if (!Settings.get("hideMoreTweets"))
            return

        const entry = getReactPropByName<Entry>(cell, "entry", true)
        if (!entry)
            return

        if (entry?.itemMetadata?.clientEventInfo?.details?.conversationDetails?.conversationSection == "RelatedTweet") {
            _logger.debug(`Removed tweet from "More tweets" section: `, entry.entryId)
            cell.remove()
        }
    }, { waitOnce: false })
}


/**
 * Marks the "Relevant people" between the tweets of a news story, which are hidden by css.
 *
 * The heading, every user and the divider are separate cells. Only the key of a cell, the id of
 * its timeline entry, tells what it belongs to.
 * The cells are marked even when the option is off, so that toggling it has an effect right away.
 * @option hideRelevantPeople
 */
function markRelevantPeople(): void {
    const mark = () => {
        if (!onPage({ i: ["trending"] }))
            return
        document.querySelectorAll("[data-testid=primaryColumn] [data-testid=cellInnerDiv]").forEach(cell => {
            const isRelevantPeople = getCellKey(cell)?.includes("trends-accounts-") ?? false
            if (cell.hasAttribute("data-gt2-relevant-people") != isRelevantPeople)
                cell.toggleAttribute("data-gt2-relevant-people", isRelevantPeople)
        })
    }
    new MutationObserver(mark).observe(document.documentElement, { childList: true, subtree: true })
    mark()
}


/**
 * Gets the key of a timeline cell, which contains the id of the timeline entry.
 * @param cell the cell ([data-testid=cellInnerDiv])
 */
function getCellKey(cell: Element): string {
    let fiber = getFiber(cell)
    for (let i = 0; fiber && i < 14; i++, fiber = fiber.return) {
        if (typeof fiber.key == "string")
            return fiber.key
    }
    return null
}
