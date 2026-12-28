import { onPage } from "./location.page"
import { Logger } from "./logger"
import { getReactPropByName } from "./react-util"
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
