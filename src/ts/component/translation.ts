import { getLanguage, getLocalizedReplaceableString, getLocalizedString, waitForElements } from "../util/util"
import { getProfileTranslation, getTweetTranslation } from "../util/request"
import { Logger } from "../util/logger"
import { getTweetData } from "../util/tweet"
import GoogleSvg from "@icon/vendor/google.svg"
import GrokSvg from "@icon/vendor/grok.svg"
import { addLinkClickHandler } from "../util/location.page"


const _logger = new Logger("component", "translation")


/**
 * Sets the label of the "Translate Tweet" button as `--gt2-translate-tweet-label` on <html>.
 * X's own "Show translation" button shows it too (css), so that both look the same.
 */
export function setTranslateTweetLabel(): void {
    const root = document.documentElement
    const label = JSON.stringify(getLocalizedString("translateTweet"))
    if (root.style.getPropertyValue("--gt2-translate-tweet-label") != label)
        root.style.setProperty("--gt2-translate-tweet-label", label)
}


/**
 * Entry function for the inline translation component.
 */
export function initializeInlineTranslation(): void {
    // @option hideTranslateTweetButton: hidden by css, so that it has an effect right away
    addInlineTranslateTweetButton()
    setTranslateTweetLabel()


    // translate quoted tweet
    document.body.addEventListener("click", translateTweetHandler, true)
    // translate LPL profile
    document.body.addEventListener("click", translateProfileHandler, true)
    // hide translation
    document.body.addEventListener("click", hideTranslationHandler, true)
}


/**
 * Adds a "Translate Tweet" button to all tweets
 * in languages that differ from the current display
 * language.
 */
function addInlineTranslateTweetButton(): void {
    waitForElements(`[data-testid=tweet] [lang]`, e => {
        // ignore tweets that already have a translate button
        if (e.parentElement.querySelectorAll(":scope > [role=button]").length)
        return

        // X shows its own "Show translation" button on the focused tweet
        let article = e.closest("article[data-testid=tweet]")
        let isQuotedTweet = e.closest("div[aria-labelledby]")?.closest("article[data-testid=tweet]") == article
        if (article?.matches("[tabindex='-1']") && !isQuotedTweet)
            return

        let tweetLang = e.getAttribute("lang")
        if (tweetLang != getLanguage() && tweetLang != "und") {
            e.insertAdjacentHTML("afterend", /*html*/`
                <div class="gt2-translate-tweet">
                    ${getLocalizedString("translateTweet")}
                </div>`)
            _logger.debug("added translate button to element: ", e)
        }
    }, { waitOnce: false })
}


/**
 * Handler for clicking the "Show original" button next to "Translated from <language>"
 * to hide the translation again.
 * @param event the mouse event
 */
function hideTranslationHandler(event: MouseEvent): void {
    let target = event.target as Element
    if (!target.matches(".gt2-show-original"))
        return

    event.preventDefault()
    // a click on the tweet would open it
    event.stopPropagation()

    let info = target.closest(".gt2-translated-tweet-info")
    info.parentElement
        .querySelectorAll(".gt2-translated-tweet, .gt2-translated-tweet-info")
        .forEach(e => e.classList.add("gt2-hidden"))

    let prev = info
    while ((prev = prev.previousElementSibling) != null) {
        if (prev.matches(".gt2-translate-tweet, [role=button]"))
            prev.classList.remove("gt2-hidden")
    }
    _logger.debug("translation hidden", target)
}


/**
 * Handler for clicking a "Translate tweet" button.
 * @param event the mouse event
 */
function translateTweetHandler(event: MouseEvent): void {
    let target = event.target as Element
    if (!target.matches(".gt2-translate-tweet"))
        return

    event.preventDefault()

    // already translated
    if (target.parentElement.querySelector(".gt2-translated-tweet")) {
        target.classList.add("gt2-hidden")
        target.parentElement
            .querySelectorAll(".gt2-translated-tweet, .gt2-translated-tweet-info")
            .forEach(e => e.classList.remove("gt2-hidden"))
        _logger.debug("translation shown", target)
        return
    }

    let isQuotedTweet = target
        ?.closest("div[aria-labelledby]")
        ?.closest("article[data-testid=tweet]") != null

    const tweet = getTweetData(target.closest("article[data-testid=tweet]"))
    if (!tweet)
        return

    // quoted tweet
    if (isQuotedTweet) {
        _logger.debug("translating quoted tweet...")

        getTweetTranslation(tweet.quoted_status.id_str, response => onTweetTranslationRequest(target, tweet.quoted_status.lang, response))
    }

    // normal tweet
    else {
        _logger.debug("translating normal tweet...")
        getTweetTranslation(tweet.id_str, response => onTweetTranslationRequest(target, tweet.lang, response))
    }
}


/**
 * Callback function for tweet translation requests.
 * @param target the target element
 * @param sourceLanguage the language code of the tweet
 * @param response the API response, null on error
 */
function onTweetTranslationRequest(target: Element, sourceLanguage: string, response: TwitterApi.v2.GrokTranslation | null) {
    _logger.debug("got translation response", response)

    let html = response?.result?.text
        ? getTranslationHtml({
            translation: response.result.text,
            entities: response.result.entities,
            sourceLanguage,
            localizedSourceLanguage: getLocalizedLanguageName(sourceLanguage),
            translationSource: "Grok"
        })
        // the original text stays
        : /*html*/`
            <div class="gt2-translated-tweet gt2-translation-error">API error translating tweet</div>`

    target.classList.add("gt2-hidden")
    target.insertAdjacentHTML("afterend", html)
    target.parentElement.querySelectorAll(`.gt2-translated-tweet a[href^="/"]`)
        .forEach(e => addLinkClickHandler(e))
}


/**
 * Gets the name of a language in the current display language.
 * @param lang language code, e.g. "en"
 * @returns the localized name, e.g. "英語", or the code if unknown
 */
export function getLocalizedLanguageName(lang: string): string {
    try {
        return new Intl.DisplayNames([getLanguage()], { type: "language" }).of(lang) ?? lang
    } catch {
        return lang
    }
}


// TODO
function translateProfileHandler(event: MouseEvent): void {
    let target = event.target as Element
    if (!target.matches(".gt2-translate-profile"))
        return
    event.preventDefault()

    _logger.debug("translating profile...")
    _logger.error("NOT IMPLEMENTED")

    let userId

    getProfileTranslation(userId, res => {
        _logger.debug("got translation response", res)

        let html = getTranslationHtml(res.profileTranslation)
        target.classList.add("gt2-hidden")
        target.insertAdjacentHTML("afterend", html)
        //addLinkClickHandler()
    })
}


/**
 * Gets the line above a translated text, which looks like the one of X:
 * icon, "Translated from <language>" and "Show original".
 * @param info the localized string "Translated from <language>"
 */
export function getTranslationInfoHtml(info: string): string {
    return /*html*/`
        <div class="gt2-translated-tweet-info">
            ${GrokSvg}
            <span>${info}</span>
            <button type="button" class="gt2-show-original">${getLocalizedString("showOriginal")}</button>
        </div>`
}


/**
 * Gets a translated tweet DOM object from a translation object.
 * @param translation tweet translation object
 * @returns a translated tweet DOM object
 */
function getTranslationHtml(translation: TwitterApi.Translation): string {
    let tl = translation.translation

    if (translation.entities) {
        _logger.debug("adding entities to translation...")
        tl = tl.populateWithEntities(translation.entities)
    }

    _logger.debug("replacing emojis...")
    tl = tl.replaceEmojis()

    let info = getLocalizedReplaceableString("translatedTweetInfo", {
        lang: translation.localizedSourceLanguage,
        source: translation.translationSource == "Google"
            ? /*html*/`<a href="https://translate.google.com">
            ${GoogleSvg}
            </a>`
            : translation.translationSource
    })

    return /*html*/`
        ${getTranslationInfoHtml(info)}
        <div class="gt2-translated-tweet">${tl}</div>`
}
