import { Logger } from "../util/logger"
import { getFiber } from "../util/react-util"
import { getTweetTranslation } from "../util/request"
import { getLanguage, getLocalizedReplaceableString, getLocalizedString } from "../util/util"
import { getLocalizedLanguageName, getTranslationInfoHtml, setTranslateTweetLabel } from "../component/translation"
import { keepAlive } from "./keep-alive"
import { getPageType, onNewUiLocationChange } from "./location"


const _logger = new Logger("new-ui", "translation")

/** The text of a tweet. A text translated by X has no `lang` attribute. */
const TWEET_TEXT = "main article div[lang]"

/** X's own row above the text: icon + "Show translation", or "Translated from …" + "Show original". */
const X_TRANSLATION_ROW = "div.gap-1:has(> span:first-child > svg):has(> button)"

/** Language codes of X for texts without a language (only links, emojis, hashtags, …). */
const NO_LANGUAGE = /^(und|zxx|art|q[a-z]{2})$/

/** The tweet the current page is about. X adds its own button to it. */
let _focusedTweetId: string = null


/**
 * Adds a "Translate Tweet" button below tweets in other languages than the display language,
 * like on the classic UI. X only has one on the page of a tweet.
 *
 * Tweets that X translates automatically (or offers to translate) are left alone.
 * The buttons are always added and hidden by css, so that the option has an effect right away.
 * @option hideTranslateTweetButton
 */
export function initializeNewUiTranslation(): void {
    onNewUiLocationChange(pathname => {
        // dialogs open over the page of the tweet
        if (!["compose", "settings"].includes(getPageType(pathname)))
            _focusedTweetId = pathname.match(/\/status\/(\d+)/)?.[1] ?? null
    })

    keepAlive(() => {
        // the app may render <html> again, which drops the inline style
        setTranslateTweetLabel()

        for (const text of Array.from(document.querySelectorAll<HTMLElement>(TWEET_TEXT))) {
            const next = text.nextElementSibling
            const existing = next?.classList.contains("gt2-translation") ? next : null
            if (!isForeign(text.lang) || text.previousElementSibling?.querySelector(X_TRANSLATION_ROW)) {
                existing?.remove()
                continue
            }
            if (existing)
                continue
            const tweetId = getTweetId(text)
            if (tweetId && tweetId != _focusedTweetId)
                addTranslateButton(text, tweetId)
        }

        // X translated the tweet in the meantime
        document.querySelectorAll(".gt2-translation").forEach(e => {
            if (!e.previousElementSibling?.hasAttribute("lang"))
                e.remove()
        })
    })
}


function isForeign(language: string): boolean {
    return !NO_LANGUAGE.test(language) && language.split("-")[0] != getLanguage().split("-")[0]
}


/**
 * Gets the id of the tweet (or quoted tweet) an element belongs to, null if there is none.
 */
function getTweetId(element: Element): string {
    for (let fiber = getFiber(element); fiber; fiber = fiber.return) {
        const id = fiber.memoizedProps?.tweet?.__id
        if (typeof id != "string")
            continue
        try {
            // global id: base64 of "Tweet:<id>"
            return atob(id).match(/^Tweet:(\d+)$/)?.[1] ?? null
        } catch {
            return null
        }
    }
    return null
}


/**
 * Adds the "Translate Tweet" button below the text of a tweet.
 * @param text the element of the text
 * @param tweetId the id of the tweet
 */
function addTranslateButton(text: HTMLElement, tweetId: string): void {
    const container = document.createElement("div")
    container.className = "gt2-translation"
    const button = document.createElement("button")
    button.type = "button"
    button.className = "gt2-translate-tweet"
    button.textContent = getLocalizedString("translateTweet")
    container.append(button)

    const sourceLanguage = text.lang
    let translation: HTMLElement[] = null
    let requested = false

    const show = (translated: boolean) => {
        button.hidden = translated
        // hides the original text (css)
        container.toggleAttribute("data-gt2-translated", translated)
        translation?.forEach(e => e.hidden = !translated)
    }

    container.addEventListener("click", event => {
        // a click on the tweet would open it
        event.stopPropagation()
        const target = event.target as Element

        const link = target.closest("a")
        if (link) {
            // the app only handles its own links, so use the one of the original text
            const original = Array.from(text.querySelectorAll("a"))
                .find(a => a.getAttribute("href") == link.getAttribute("href"))
            if (original && !link.target && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
                event.preventDefault()
                original.click()
            }
        } else if (target.closest(".gt2-show-original")) {
            show(false)
        } else if (target == button) {
            if (translation)
                show(true)
            else if (!requested) {
                requested = true
                button.classList.add("gt2-loading")
                _logger.debug("translating tweet", tweetId)
                getTweetTranslation(tweetId, response => {
                    requested = false
                    button.classList.remove("gt2-loading")
                    const result = response?.result
                    const elements = createTranslation(
                        removeHiddenUrls(result?.text, result?.entities, text), result?.entities, sourceLanguage)
                    // after an error, the next click tries again
                    container.querySelectorAll(".gt2-translated-tweet-info, .gt2-translated-tweet").forEach(e => e.remove())
                    container.append(...elements)
                    if (result?.text) {
                        translation = elements
                        show(true)
                    }
                })
            }
        }
    })

    text.after(container)
}


/**
 * Removes the links at the end that X does not show in the original text (link cards and media).
 * @param translation the translated text
 * @param entities the entities of the translated text
 * @param original the element of the original text
 */
function removeHiddenUrls(translation: string, entities: TwitterApi.Entities, original: Element): string {
    let match: RegExpMatchArray
    while ((match = translation?.match(/\s*(https:\/\/t\.co\/\w+)\s*$/))) {
        const shown = entities?.urls?.find(u => u.url == match[1])?.display_url
        const rest = translation.slice(0, match.index)
        if (!rest || (shown && original.textContent.includes(shown.replace(/…$/, ""))))
            break
        translation = rest
    }
    return translation
}


/**
 * Creates the elements of a translation: a line with the source, and the text.
 * @param text the translated text, empty on error
 * @param entities the entities of the text
 * @param sourceLanguage the language code of the tweet
 */
function createTranslation(text: string, entities: TwitterApi.Entities, sourceLanguage: string): HTMLElement[] {
    const content = document.createElement("div")
    content.className = "gt2-translated-tweet"
    if (!text) {
        content.textContent = "API error translating tweet"
        return [content]
    }

    const template = document.createElement("template")
    template.innerHTML = getTranslationInfoHtml(getLocalizedReplaceableString("translatedTweetInfo", {
        lang: getLocalizedLanguageName(sourceLanguage),
        source: "Grok"
    })).trim()
    const info = template.content.firstElementChild as HTMLElement

    // the text is not trusted, so it is only added as text
    for (const part of text.split(/(https:\/\/t\.co\/\w+|(?<![\w/])[@＠]\w{1,15}|(?<![\w/&])[#＃][\p{L}\p{N}\p{M}_]+)/u)) {
        if (/^https:\/\/t\.co\//.test(part)) {
            const url = entities?.urls?.find(u => u.url == part)
            const link = createLink(part, url?.display_url ?? part)
            link.target = "_blank"
            link.rel = "noopener noreferrer"
            // read by the t.co expansion (option expandTcoShortlinks)
            link.title = url?.expanded_url ?? ""
            content.append(link)
        } else if (/^[@＠]\w/.test(part))
            content.append(createLink(`/${part.slice(1)}`, part))
        else if (/^[#＃]./.test(part))
            content.append(createLink(`/hashtag/${encodeURIComponent(part.slice(1))}`, part))
        else
            content.append(part)
    }
    return [info, content]
}


function createLink(url: string, text: string): HTMLAnchorElement {
    const link = document.createElement("a")
    link.textContent = text
    link.href = url
    return link
}
