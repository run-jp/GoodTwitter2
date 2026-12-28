import { Logger } from "../util/logger"
import { getReactPropByName } from "../util/react-util"
import {
    addClickHandlerToMockElement,
    expandTcoShortlink,
    getCurrentUserInfo,
    getLocalizedString,
    waitForElements,
    watchForElementChanges,
    watchForMultipleElementChanges
} from "../util/util"
import { REGEX } from "../constants"
import { Settings } from "../util/settings"
import { navigate, onModal } from "../util/location.page"

const _logger = new Logger("component", "profile")

/** How long to wait for the tabs of a profile. */
const TABS_TIMEOUT = 8000

/**
 * When going from one profile to another, the app reuses the elements. If both have the same
 * structure (e.g. both are verified), only the texts change.
 */
const PROFILE_OBSERVER_OPTIONS: MutationObserverInit = { characterData: true, subtree: true }

/** The user whose data is in the legacy layout. */
let _legacyProfileUser: string = null
/** The element that data was read from. */
let _legacyProfileSource: { element: HTMLElement, user: string } = null

/** The last visited profile (see openMediaTabOfProfile). */
let _lastProfile: string = null
let _stopMediaTab: () => void = null


export function initializeProfile(): void {
    _logger.debug("initializing profile page")
    addLegacyProfileHeaderSkeleton()

    // these check their settings themselves, so that changes work without a reload
    rebuildLegacyProfilePage()
    expandProfileTcoShortlinks()
    updateLegacyProfileLayout()
    Settings.onChange(key => {
        if (key == "legacyProfile")
            updateLegacyProfileLayout()
    })
}


/**
 * Turns the legacy layout on only while its data belongs to the opened profile.
 * Otherwise the page would have an empty banner until (or in case of an error: although) the
 * profile isn't loaded.
 * @option legacyProfile
 */
export function updateLegacyProfileLayout(): void {
    // the page of a revisited profile has to load again, too
    if (document.body.dataset.pageType != "profile")
        _legacyProfileUser = null
    // unless it only was covered by a dialog that has its own page
    else if (_legacyProfileUser == null && _legacyProfileSource?.element.isConnected)
        _legacyProfileUser = _legacyProfileSource.user

    const active = Settings.get("legacyProfile")
        && _legacyProfileUser != null
        && _legacyProfileUser == location.pathname.split("/")[1]?.toLowerCase()
    if (document.body.classList.contains("gt2-opt-legacy-profile") != active)
        document.body.classList.toggle("gt2-opt-legacy-profile", active)
}


/**
 * Opens the media tab when a profile page is visited.
 * The other tabs stay reachable: it runs again only after leaving the profile,
 * and not when coming back with the back button.
 * @param traversed whether the page was opened with the back or forward button
 * @option profileMediaRedirect
 */
export function openMediaTabOfProfile(traversed: boolean): void {
    _stopMediaTab?.()
    _stopMediaTab = null

    // dialogs and photos open over the profile
    const [name, tab] = location.pathname.split("/").filter(p => p.length > 0)
    if (onModal() || ["photo", "header_photo"].includes(tab))
        return

    const isProfile = document.body.dataset.pageType == "profile"
        || ["followers", "verified_followers", "followers_you_follow", "following"].includes(tab)
    const profile = isProfile ? name?.toLowerCase() ?? null : null
    const isNewVisit = profile != null && profile != _lastProfile && !traversed
    _lastProfile = profile
    if (!isNewVisit || tab || !Settings.get("profileMediaRedirect"))
        return

    const abortController = new AbortController()
    const timeout = setTimeout(() => _stopMediaTab?.(), TABS_TIMEOUT)
    _stopMediaTab = () => {
        abortController.abort()
        clearTimeout(timeout)
    }
    waitForElements(`main [role=tab][href="/${name}/media" i][aria-selected=false]`, e => {
        _logger.debug("opening the media tab")
        // replace the history entry, so that the back button leaves the profile
        navigate(e.getAttribute("href"), true)
    }, { signal: abortController.signal })
}

/**
 * Checks for t.co shortlinks in the normal profile page and expands them.
 */
function expandProfileTcoShortlinks() {
    let urls = []

    watchForElementChanges(`[data-testid=UserName]`, userNameElement => {
        if (Settings.get("legacyProfile") || !Settings.get("expandTcoShortlinks"))
            return
        const userInfo = getReactPropByName<User>(userNameElement, "user", true)
        if (!userInfo)
            return

        urls = (userInfo.entities.url?.urls ?? []).concat(userInfo.entities.description?.urls ?? [])

        // links that the app reused from the last profile
        document.querySelectorAll<HTMLAnchorElement>(`[data-testid=UserName] ~ * a[href*="//t.co/"]`)
            .forEach(anchor => expandTcoShortlink(anchor, urls))
    }, { waitOnce: false, mutationObserverOptions: PROFILE_OBSERVER_OPTIONS })

    waitForElements(`[data-testid=UserName] ~ * a`, anchor => {
        if (!Settings.get("legacyProfile") && Settings.get("expandTcoShortlinks"))
            expandTcoShortlink(anchor, urls)
    }, { waitOnce: false })
}

/**
 * Adds the skeleton HTML of the legacy profile layout to the DOM.
 * The app renders everything again when the theme is changed, so it can be needed more than once.
 */
function addLegacyProfileHeaderSkeleton(): void {
    waitForElements("header", header => {
        if (document.querySelector(".gt2-legacy-profile-banner"))
            return

        header.insertAdjacentHTML("afterend", /*html*/`
            <div class="gt2-legacy-profile-banner">
                <img src="" alt="" />
            </div>
            <div class="gt2-legacy-profile-nav">
                <div class="gt2-legacy-profile-nav-left">
                    <div class="gt2-legacy-profile-nav-avatar">
                        <img src="" alt="" />
                    </div>
                    <div>
                        <div class="gt2-legacy-profile-name"></div>
                        <div class="gt2-legacy-profile-screen-name-wrap">
                            <span class="gt2-legacy-profile-screen-name"></span>
                            <span class="gt2-legacy-profile-follows-you"></span>
                        </div>
                    </div>
                </div>
                <div class="gt2-legacy-profile-nav-center">
                    <a class="gt2-legacy-profile-stats-tweets" href="" title="">
                        <div>${getLocalizedString("statsTweets")}</div>
                        <div data-gt2-stat-content></div>
                    </a>
                    <a class="gt2-legacy-profile-stats-following" href="" title="">
                        <div>${getLocalizedString("statsFollowing")}</div>
                        <div data-gt2-stat-content></div>
                    </a>
                    <a class="gt2-legacy-profile-stats-followers" href="" title="">
                        <div>${getLocalizedString("statsFollowers")}</div>
                        <div data-gt2-stat-content></div>
                    </a>
                    <a class="gt2-legacy-profile-stats-likes" href="" title="">
                        <div>${getLocalizedString("statsLikes")}</div>
                        <div data-gt2-stat-content></div>
                    </a>
                </div>
                <div class="gt2-legacy-profile-nav-right"></div>
            </div>`)

        document.querySelector(".gt2-legacy-profile-nav-center").addEventListener("click", (event: MouseEvent) => {
            const href = (event.target as Element).closest("a")?.getAttribute("href")
            // let the browser handle new tab/window clicks
            if (!href || event.ctrlKey || event.metaKey || event.shiftKey || event.button != 0)
                return
            event.preventDefault()
            navigate(href)
        })
    }, { waitOnce: false })
}

/**
 * Adds data to the legacy profile page skeleton.
 */
function rebuildLegacyProfilePage(): void {
    _logger.debug("rebuilding legacy profile page")
    let userInfo: User

    watchForMultipleElementChanges(
        `[data-testid=UserName]`,
        `.gt2-legacy-profile-info`,
        userNameElement =>
    {
        if (!Settings.get("legacyProfile"))
            return
        userInfo = getReactPropByName<User>(userNameElement, "user", true)
        if (!userInfo)
            return
        _logger.debug("found changed userName element", userInfo)

        // avatar
        const avatarElement = document.querySelector<HTMLElement>(".gt2-legacy-profile-nav-avatar")
        avatarElement.querySelector("img")
            .setAttribute("src", userInfo.profile_image_url_https.replace(REGEX.AVATAR_SUFFIX, "_400x400"))

        // banner
        document.querySelector(".gt2-legacy-profile-banner img")
            .setAttribute("src", userInfo.profile_banner_url ?? "")

        // name
        const nameElement = userNameElement.querySelector(":scope > div:nth-child(1) > div > div:nth-child(1) > div")
        document.querySelectorAll(".gt2-legacy-profile-name")
            .forEach(e => e.replaceChildren(nameElement.cloneNode(true)))

        // screenName
        document.querySelectorAll(".gt2-legacy-profile-screen-name")
            .forEach(e => e.replaceChildren(userInfo.screen_name))

        // follows you
        const followsYouElement = userNameElement.querySelector("[data-testid=userFollowIndicator]")
        document.querySelectorAll(".gt2-legacy-profile-follows-you")
            .forEach(e => e.replaceChildren(followsYouElement?.cloneNode(true) ?? ""))

        // stats
        const statData: {
            selector: string
            href: string
            count: number
        }[] = [
            {
                selector: ".gt2-legacy-profile-stats-tweets",
                href: `/${userInfo.screen_name}`,
                count: userInfo.statuses_count
            }, {
                selector: ".gt2-legacy-profile-stats-following",
                href: `/${userInfo.screen_name}/following`,
                count: userInfo.friends_count
            }, {
                selector: ".gt2-legacy-profile-stats-followers",
                href: `/${userInfo.screen_name}/followers`,
                count: userInfo.followers_count
            }, {
                selector: ".gt2-legacy-profile-stats-likes",
                href: `/${userInfo.screen_name}/likes`,
                count: userInfo.favourites_count
            }
        ]

        for (const { selector, href, count } of statData) {
            const anchor = document.querySelector(selector)
            // the likes of other users aren't public anymore, x.com would go back to the profile
            if (href.endsWith("/likes") && userInfo.screen_name != getCurrentUserInfo().screenName)
                anchor.removeAttribute("href")
            else
                anchor.setAttribute("href", href)
            anchor.setAttribute("title", count.humanize())
            anchor.querySelector(`[data-gt2-stat-content]`)
                .replaceChildren(count.humanizeShort())
        }

        // description (empty)
        if (!userInfo.description || userInfo.description == "") {
            document.querySelector(".gt2-legacy-profile-description")?.replaceChildren("")
        }

        // followers you follow (still those of the last profile, if this one has none)
        if (!document.querySelector(`[data-testid=primaryColumn] [href$="/followers_you_follow"]`))
            document.querySelector(".gt2-legacy-profile-followers-you-follow")?.replaceChildren()

        // buttons
        const buttons = userNameElement.previousElementSibling.querySelector(`:scope > :not([data-testid])`)
        if (buttons) {
            document.querySelector(".gt2-legacy-profile-nav-right").replaceChildren(buttons)
        }

        _legacyProfileUser = userInfo.screen_name.toLowerCase()
        _legacyProfileSource = { element: userNameElement, user: _legacyProfileUser }
        updateLegacyProfileLayout()
    }, {
        waitOnce: false,
        mutationObserverOptions: PROFILE_OBSERVER_OPTIONS
    }, { waitOnce: false })

    // items
    watchForMultipleElementChanges(
        `[data-testid=primaryColumn] [data-testid=UserProfileHeader_Items]`,
        `.gt2-legacy-profile-items`,
        (source, destination) =>
    {
        if (!Settings.get("legacyProfile"))
            return
        _logger.debug("found items element")
        destination.replaceChildren(source.cloneNode(true))

        // go over all links
        destination.querySelectorAll(`a`).forEach(a => {
            if (Settings.get("expandTcoShortlinks")) {
                expandTcoShortlink(a, userInfo?.entities.url?.urls ?? [])
            }
        })

        // mocked click handlers
        const professionalCategory = destination.querySelector<HTMLElement>(`[data-testid=UserProfessionalCategory]`)
        if (professionalCategory) {
            addClickHandlerToMockElement(
                professionalCategory,
                source.querySelector<HTMLElement>(`[data-testid=UserProfessionalCategory] [role=button]`))
        }
    }, {
        waitOnce: false,
        mutationObserverOptions: PROFILE_OBSERVER_OPTIONS
    }, { waitOnce: false })

    // description
    watchForMultipleElementChanges(
        `[data-testid=primaryColumn] [data-testid=UserDescription]`,
        `.gt2-legacy-profile-description`,
        (source, destination) =>
    {
        if (!Settings.get("legacyProfile"))
            return
        _logger.debug("found description element", source, destination)
        destination.replaceChildren(source.cloneNode(true))

        // go over all links
        destination.querySelectorAll(`a`).forEach(a => {
            // expand t.co links
            if (Settings.get("expandTcoShortlinks")) {
                expandTcoShortlink(a, userInfo?.entities.description?.urls ?? [])
            }

            // clicking @user
            if (a.textContent.trimStart().startsWith("@")) {
                const href = a.getAttribute("href")
                const sourceA = source.querySelector(`[href="${href}"]`)
                const onClick = getReactPropByName<(e: MouseEvent) => void>(sourceA, "onClick")
                a.addEventListener("click", onClick)
            }
        })
    }, {
        waitOnce: false,
        mutationObserverOptions: PROFILE_OBSERVER_OPTIONS
    }, { waitOnce: false })

    // followers you follow
    document.querySelector(".gt2-legacy-profile-followers-you-follow")
        ?.replaceChildren("")
    watchForMultipleElementChanges(
        `[data-testid=primaryColumn] [href$="/followers_you_follow"]`,
        `.gt2-legacy-profile-followers-you-follow`,
        (source, destination) =>
    {
        if (!Settings.get("legacyProfile") || !source.isConnected)
            return
        _logger.debug("found followers you follow element")
        destination.replaceChildren(source.cloneNode(true))
    }, {
        waitOnce: false,
        mutationObserverOptions: PROFILE_OBSERVER_OPTIONS
    }, { waitOnce: false })
}
