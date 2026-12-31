import { waitForElements, watchForElementChanges, isLoggedIn, getSvgSelector } from "./util/util"
import { getTweetData } from "./util/tweet"
import { BG_COLOR_TO_THEME, GM_KEYS, RESOURCE, TEXT_COLOR_TO_THEME } from "./constants"
import { Settings } from "./util/settings"
import { Logger } from "./util/logger"
import { initializeFont } from "./util/font"
import { initializeMainWidth } from "./util/main-width"
import { getStoreState } from "./util/react-util"
import { keepAlive } from "./new-ui/keep-alive"
import NotificationsActiveSvg from "@icon/2022/notifications-active.svg"
import NotificationAddSvg from "@icon/2022/notification-add.svg"


const _logger = new Logger("style")


/**
 * Entry function for all style adjustments.
 */
export function initializeStyle(): void {
    // user color
    waitForElements(`header [href="/compose/post"], header [href="/compose/tweet"]`, updateAccentColor, { waitOnce: false })
    // chosen in the display settings: x.com changes the color without a reload
    document.addEventListener("change", e => {
        if ((e.target as HTMLInputElement).name?.includes("COLOR_PICKER"))
            setTimeout(() => updateAccentColor(document.querySelector("main")), 100)
    })

    // font size
    watchForElementChanges(`html[style*="font-size"]`, e => {
        let fontSize = e.style.fontSize
        let fontSizeCurrent = document.documentElement.style.getPropertyValue("--font-size")
        if (fontSize != fontSizeCurrent) {
            document.documentElement.style.setProperty("--font-size", fontSize)
            _logger.debug(`set --font-size to "${fontSize}"`)
        }
    })

    // theme from last time
    setTheme(GM_getValue(GM_KEYS.THEME, "dim"))

    // theme current
    if (isLoggedIn()) {
        waitForElements(`[data-testid="DMDrawerHeader"] h2 span`, homeSpan => {
            let textColor = getComputedStyle(homeSpan).color
            let bgColor = getComputedStyle(document.body).backgroundColor

            // white, white-hc, dim & lightsout have a unique text color
            if (TEXT_COLOR_TO_THEME.hasOwnProperty(textColor))
                setTheme(TEXT_COLOR_TO_THEME[textColor])

            // lightout-hc has a unique background color
            else if (BG_COLOR_TO_THEME.hasOwnProperty(bgColor))
                setTheme(BG_COLOR_TO_THEME[bgColor])

            // assume dim-hc
            else setTheme("dim-hc")
        }, { waitOnce: false })
    }

    // not logged in
    else {
        if (document.cookie.match(/night_mode=1/)) setTheme("dim")
        else if (document.cookie.match(/night_mode=2/)) setTheme("lightsout")
        else                                            setTheme("white")
    }

    // scrollbar width
    let scrollbarWidth = getScrollbarWidth()
    document.documentElement.style.setProperty("--scrollbar-width", `${scrollbarWidth}px`)
    _logger.debug(`set --scrollbar-width to "${scrollbarWidth}px"`)


    // @option font
    initializeFont()

    // @option widerMain
    initializeMainWidth()

    // @option colorOverride
    if (Settings.get("colorOverride")) {
        let colorOverride = Settings.get("colorOverrideValue")
        document.documentElement.style.setProperty("--color-raw-accent-override", colorOverride)
        _logger.debug(`set --color-raw-accent-override to "${colorOverride}"`)
    }

    // add stylesheet
    GM_addStyle(GM_getResourceText(RESOURCE.CSS)).classList.add("gt2-style")
    _logger.debug("added stylesheet")

    // additional rules
    setAdditionalStyleRules()
}


/** The colors of the display settings (the default blue is replaced with the classic one). */
const X_ACCENT_COLORS = {
    blue: null,
    yellow: "255, 212, 0",
    magenta: "249, 24, 128",
    purple: "120, 86, 255",
    orange: "255, 122, 0",
    green: "0, 186, 124",
}


/**
 * Uses the color chosen in the display settings of x.com for the GT2 elements, and
 * marks it on <html> for the option colorOverride (see common/colors.scss).
 *
 * The color can't be taken from an element: the post button is black or white now.
 * @param element any element of the app
 */
function updateAccentColor(element: Element): void {
    const root = document.documentElement
    let name = "blue"
    try {
        // e.g. "blue500"
        const themeColor = String(getStoreState(element)?.settings?.local?.themeColor)
        name = Object.keys(X_ACCENT_COLORS).find(c => themeColor.startsWith(c)) ?? name
        _logger.debug(`accent color of x.com: "${themeColor}"`)
    } catch (e) {
        _logger.error("couldn't read the accent color of x.com", e)
    }

    root.dataset.gt2XAccent = name
    if (X_ACCENT_COLORS[name])
        root.style.setProperty("--color-raw-accent-normal", X_ACCENT_COLORS[name])
    else
        root.style.removeProperty("--color-raw-accent-normal")
}


/**
 * Get the current scrollbar width.
 * Reference: https://stackoverflow.com/q/8079187
 * @returns the width of the scrollbar
 */
export function getScrollbarWidth(): number {
    if (document.documentElement.dataset.hasOwnProperty("minimalscrollbar")) {
        return 0
    }

    let div = document.createElement("div")
    div.style.setProperty("overflow-x", "hidden")
    div.style.setProperty("overflow-y", "scroll")
    div.style.setProperty("position", "absolute")
    div.style.setProperty("top", "-100px")
    document.body.appendChild(div)
    let out = div.offsetWidth - div.clientWidth
    document.body.removeChild(div)
    return out
}

/**
 * Sets a theme.
 * @param theme theme to set
 */
function setTheme(theme: Theme): void {
    // TODO not needed anymore except for high contrast cases
    // document.documentElement.dataset.theme = theme
    // _logger.debug(`set theme to ${theme}`)
    // GM_setValue(GM_KEYS.THEME, theme)
}


/**
 * Hides follow suggestions.
 * @option hideFollowSuggestions
 */
function hideFollowSuggestions(): void {
    // helper function
    function hideFromTimeline(div: Element) {
        if (!div) return div
        if (div.previousElementSibling) {
            div = div.previousElementSibling

            if (div.querySelector("article")) return
            div.classList.add("gt2-hidden")

        } else {
            // if (window.scrollY < 500) return
            setTimeout(() => {
                div = hideFromTimeline(div)
            }, 100)
        }
        return div
    }

    const links = ["connect_people", "topics/picker", "lists/suggested"].map(e => `[href^="/i/${e}"]`)
    const selector = links.map(e => `[data-testid=primaryColumn] section ${e}`).join(", ")

    waitForElements(selector, e => {
        const type = Math.pow(2, links.findIndex(link => e.matches(link)))
        // users between the tweets of a profile belong to the profile page, like on the new UI
        const selection = type == 1 && document.body.dataset.pageType == "profile"
            ? Settings.get("hideFollowSuggestionsProfileSel")
            : Settings.get("hideFollowSuggestionsTimelineSel")
        if (!Settings.get("hideFollowSuggestions") || !(selection & type))
            return

        let div = e.closest(`[data-testid=cellInnerDiv]`)

        div?.classList?.add("gt2-hidden")
        if (div?.nextElementSibling?.querySelector("div > div:empty")) {
            div.nextElementSibling.classList.add("gt2-hidden")
        }

        for (let i = 0; i < 6; i++) {
            div = hideFromTimeline(div)
        }
    }, { waitOnce: false })

    // profile page (Who to follow / Suggested)
    waitForElements(`a[href$="/header_photo"] ~ [style=""] aside [data-testid=UserCell]:nth-child(1)`, e => {
        if (Settings.get("hideFollowSuggestions") && (Settings.get("hideFollowSuggestionsProfileSel") & 1) == 1)
            e.closest(`[style=""]`).classList.add("gt2-hidden")
    }, { waitOnce: false })
}


/** The icon on the cover of media with content warnings. */
const COVER_ICON = `[d^="M3.693 21.707l-1.414-1.414 2.429-2.429c-2.479-2.421-3.606-5.376-3.658-5.513l-.131-."]`

/**
 * Shows media with content warnings.
 * @option showMediaWithContentWarnings
 */
function showMediaWithContentWarnings(): void {
    const selector = `
        [data-testid=tweet] [href^="/"][href*="/photo/1"] [data-testid=tweetPhoto],
        [data-testid=tweet] [data-testid=previewInterstitial]`
    waitForElements(selector, e => {
        // all types: done by css
        if (!Settings.get("showMediaWithContentWarnings") || Settings.get("showMediaWithContentWarningsSel") == 7)
            return

        let tweetArticle = e.closest("[data-testid=tweet]")
        let opt = Settings.get("showMediaWithContentWarningsSel")

        if (tweetArticle.querySelector(COVER_ICON)) {
            const tweet = getTweetData(tweetArticle)
            if (!tweet)
                return

            // the hidden media may also belong to the quoted tweet
            const media = [tweet, tweet.quoted_status].flatMap(t => t?.extended_entities?.media ?? [])
            let score = media.filter(e => e.hasOwnProperty("sensitive_media_warning")).map(m => {
                return ["adult_content", "graphic_violence", "other"].reduce((p, c, i) => {
                    return p + (m.sensitive_media_warning[c] ? Math.pow(2, i) : 0)
                }, 0)
            }).reduce((p, c) => p | c, 0)
            if (score == 0)
                return

            _logger.debug(`got content warning. tweet id: ${tweet.id_str}, opt: ${opt} score: ${score}`)
            if ((score & opt) == score) {
                tweetArticle.setAttribute("data-gt2-show-media", "1")
            }
        }
    }, { waitOnce: false })
}


/**
 * Shows media with content warnings in the media tab of profiles and in the media viewer.
 * These are not inside of a tweet element, so the covers are marked one by one.
 * @option showMediaWithContentWarnings
 */
function showMediaWithContentWarningsOutsideTweets(): void {
    keepAlive(() => {
        const selected = Settings.get("showMediaWithContentWarnings")
            ? Settings.get("showMediaWithContentWarningsSel") as number
            : null

        for (const icon of Array.from(document.querySelectorAll(`main li ${COVER_ICON}, [role=dialog] ${COVER_ICON}`))) {
            if (icon.closest("[data-testid=tweet]"))
                continue

            // wrapper > (blurred media) + (cover with the icon)
            let cover = icon.closest("svg") as Element
            for (let i = 0; i < 5 && cover && !cover.previousElementSibling; i++)
                cover = cover.parentElement
            if (!cover?.previousElementSibling)
                continue

            let show = selected == 7
            if (selected != null && !show) {
                // the link of the item in the media tab, or the address of the viewer
                const href = icon.closest("li")?.querySelector("a[href*='/status/']")?.getAttribute("href") ?? location.pathname
                const score = getContentWarnings(icon, href.match(/\/status\/(\d+)/)?.[1])
                show = (score & selected) == score
            }
            if (cover.parentElement.hasAttribute("data-gt2-show-covered-media") != show)
                cover.parentElement.toggleAttribute("data-gt2-show-covered-media", show)
        }
    })
}


/**
 * Gets the content warnings of the media of a tweet from X's store, as a bit mask
 * (1: adult content, 2: graphic violence, 4: other).
 * @param element an element of the app
 * @param tweetId the id of the tweet
 */
function getContentWarnings(element: Element, tweetId: string): number {
    try {
        const state = getStoreState(element.closest("svg"))
        const media = state?.entities.tweets.entities[tweetId]?.extended_entities?.media

        let score = 0
        for (const { sensitive_media_warning: warning } of Array.from<any>(media ?? [])) {
            ["adult_content", "graphic_violence", "other"].forEach((name, i) => {
                if (warning?.[name])
                    score |= 1 << i
            })
        }
        // x.com calls media without a specific warning "sensitive content", too
        return score || 4
    } catch (e) {
        _logger.error("couldn't read the content warnings of the media", e)
        return 7
    }
}


/**
 * Sets additional style rules.
 * Mostly based on user specified options.
 */
function setAdditionalStyleRules(): void {
    // these check their settings themselves, so that changes work without a reload
    hideFollowSuggestions()
    showMediaWithContentWarnings()
    showMediaWithContentWarningsOutsideTweets()

    // @option colorOverride: ignore reply/like/retweet/share on tweets
    waitForElements(`[data-testid=tweet] [role=group] [role=button] *`, e => {
        e.setAttribute("data-gt2-color-override-ignore", "")
    })

    // @option colorOverride: ignore verified badge
    waitForElements(`path[d^="M22.5 12.5c0-1.58-.875"]`, e => {
        e.closest("svg").setAttribute("data-gt2-color-override-ignore", "")
    })

    // @option colorOverride: ignore pickers at display settings page
    waitForElements(`[data-gt2-path="i/display"] div:nth-last-child(2) > div > [role=radiogroup],
                      [data-gt2-path="settings/display"] div:nth-last-child(2) > div > [role=radiogroup]`, e => {
        let aria = e.closest("[aria-labelledby]")

        // font size
        aria?.querySelectorAll("[dir]:nth-child(3) + div:not([dir]) > div > div > div[dir] + div *")
            .forEach(e => e.setAttribute("data-gt2-color-override-ignore", ""))

        // color picker
        aria?.querySelectorAll("[name*=COLOR_PICKER]").forEach(e => {
            e.closest("label")
                ?.querySelectorAll("*")
                .forEach(e => e.setAttribute("data-gt2-color-override-ignore", ""))
        })
    })

    // do not add dividers to tweet inline threads
    waitForElements(`[data-testid=cellInnerDiv] article,
                      [data-testid=cellInnerDiv] a[href^="/i/status/"]`, e => {
        Array.from(e.closest(`[data-testid=cellInnerDiv]`)?.children || [])
            .forEach(e => e.setAttribute("data-gt2-divider-add-ignore", ""))
    })

    // color notifications bell (activated)
    waitForElements(getSvgSelector(NotificationsActiveSvg), e => {
        e.closest(`[role=button]`)?.setAttribute("data-gt2-bell-full-color", "")
    })

    // color notifications bell (deactivated)
    waitForElements(getSvgSelector(NotificationAddSvg), e => {
        e.closest(`[role=button]`)?.removeAttribute("data-gt2-bell-full-color")
    })
}
