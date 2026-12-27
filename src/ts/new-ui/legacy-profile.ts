import { Logger } from "../util/logger"
import { getFiber } from "../util/react-util"
import { Settings } from "../util/settings"
import { getLocalizedString } from "../util/util"
import { REGEX } from "../constants"
import { keepAlive } from "./keep-alive"
import { getPageType, onNewUiLocationChange } from "./location"
import { getRelaySource } from "./timeline"


const _logger = new Logger("new-ui", "legacy-profile")

/** Elements of the copies that forward clicks to the original element. */
const CLICKABLE = "a, button"

/** X's ad for the verified badge, shown on the own profile. */
const PREMIUM_LINK = `a[href^="/i/premium_sign_up"]`

/** Below this width X has no right sidebar, which holds name, bio, etc. in narrow windows. */
const TWO_COLUMNS_MIN_WIDTH = 1024

/** The parts of X's profile header. */
interface OriginalHeader {
    /** the link around the banner, null without a banner */
    banner: HTMLElement
    avatar: HTMLElement
    name: HTMLElement
    /** name, bio, items, ... from top to bottom */
    info: HTMLElement[]
    /** follow, message, edit profile, "..." */
    buttons: HTMLElement[]
    following: HTMLElement
    followers: HTMLElement
    affiliates: HTMLElement
    /** the blocks to hide: everything above the tabs */
    blocks: HTMLElement[]
}

let _pathname = location.pathname

/** original element of each clickable element in the copies */
const _originals = new WeakMap<Element, HTMLElement>()


/**
 * Shows profile pages in the old layout: banner over the whole width, a bar with the numbers and
 * buttons below it, and name, bio, etc. in the left sidebar.
 *
 * X's own header stays in place (hidden by css), because the app would break if its elements were
 * moved. Copies are shown instead, and clicks on them are forwarded to the original elements.
 * @option legacyProfile
 */
export function initializeNewUiLegacyProfile(): void {
    onNewUiLocationChange(pathname => {
        // dialogs and photos open over the profile
        const [name, tab] = pathname.split("/").filter(p => p.length > 0)
        if (!["compose", "settings"].includes(name) && !["photo", "header_photo"].includes(tab))
            _pathname = pathname
    })

    // not <div>: the only one in the frame is the grid of the columns
    const banner = document.createElement("section")
    banner.className = "gt2-legacy-profile-banner"
    const nav = document.createElement("nav")
    nav.className = "gt2-legacy-profile-nav"
    nav.innerHTML = /*html*/`
        <div class="gt2-legacy-profile-nav-left">
            <a class="gt2-legacy-profile-avatar"><img alt=""></a>
            <div class="gt2-legacy-profile-nav-name"></div>
        </div>
        <div class="gt2-legacy-profile-nav-center"></div>
        <div class="gt2-legacy-profile-nav-right"></div>`
    const info = document.createElement("div")
    info.className = "gt2-legacy-profile-info"

    for (const container of [banner, nav, info])
        container.addEventListener("click", forwardClick)

    const root = document.documentElement
    const updateScrolled = () => {
        const scrolled = nav.isConnected && banner.getBoundingClientRect().bottom <= nav.getBoundingClientRect().top - 1
        if (root.hasAttribute("data-gt2-legacy-profile-scrolled") != scrolled)
            root.toggleAttribute("data-gt2-legacy-profile-scrolled", scrolled)
    }
    window.addEventListener("scroll", updateScrolled, { passive: true })

    const render = (original: OriginalHeader, user: UserData) => {
        // banner
        if (user.bannerUrl) {
            const link = document.createElement("a")
            const image = document.createElement("img")
            image.src = `${user.bannerUrl}/1500x500`
            image.alt = ""
            link.append(image)
            setOriginal(link, original.banner)
            banner.replaceChildren(link)
        } else
            banner.replaceChildren()

        // avatar
        const avatar = nav.querySelector<HTMLAnchorElement>(".gt2-legacy-profile-avatar")
        const image = avatar.querySelector("img")
        const avatarUrl = user.avatarUrl?.replace(REGEX.AVATAR_SUFFIX, "_400x400")
            ?? original.avatar.querySelector("img")?.src ?? ""
        if (image.getAttribute("src") != avatarUrl)
            image.src = avatarUrl
        avatar.classList.toggle("gt2-square", user.squareAvatar)
        setOriginal(avatar, original.avatar)

        const copyInfo = (line: HTMLElement) => {
            const element = copy(line)
            if (line == original.name)
                element.querySelectorAll(".x-button").forEach(e => e.remove())
            return element
        }
        nav.querySelector(".gt2-legacy-profile-nav-name").replaceChildren(copyInfo(original.name))

        // numbers
        const stats: [string, number, HTMLElement][] = [
            [getLocalizedString("statsTweets"), user.tweets, findTabs()?.querySelector("[role=tab]")],
            [getLocalizedString("statsFollowing"), user.following, original.following],
            [getLocalizedString("statsFollowers"), user.followers, original.followers],
        ]
        nav.querySelector(".gt2-legacy-profile-nav-center").replaceChildren(...stats
            .filter(([, count]) => typeof count == "number")
            .map(([label, count, target], i) => {
                const stat = document.createElement("a")
                stat.title = count.humanize()
                stat.classList.toggle("gt2-active", i == 0)
                for (const text of [label, count.humanizeShort()]) {
                    const line = document.createElement("div")
                    line.textContent = text
                    stat.append(line)
                }
                setOriginal(stat, target)
                return stat
            }))

        nav.querySelector(".gt2-legacy-profile-nav-right").replaceChildren(...original.buttons.map(copy))
        info.replaceChildren(...[...original.info, original.affiliates].filter(e => e).map(copyInfo))
    }

    const twoColumns = window.matchMedia(`(min-width: ${TWO_COLUMNS_MIN_WIDTH}px)`)
    let lastContent: string = null
    const update = () => {
        const original = Settings.get("legacyProfile") && twoColumns.matches && getPageType(_pathname) == "profile"
            ? findHeader() : null
        const frame = document.querySelector("[data-app-frame]")
        const sidebar = document.querySelector(".gt2-left-sidebar-inner")
        if (!original || !frame || !sidebar) {
            if (root.hasAttribute("data-gt2-legacy-profile"))
                root.removeAttribute("data-gt2-legacy-profile")
            for (const e of [banner, nav, info])
                if (e.isConnected)
                    e.remove()
            document.querySelectorAll("[data-gt2-legacy-profile-original]")
                .forEach(e => e.removeAttribute("data-gt2-legacy-profile-original"))
            return
        }

        if (!root.hasAttribute("data-gt2-legacy-profile"))
            root.setAttribute("data-gt2-legacy-profile", "")
        for (const block of original.blocks)
            if (!block.hasAttribute("data-gt2-legacy-profile-original"))
                block.setAttribute("data-gt2-legacy-profile-original", "")

        const grid = frame.querySelector(":scope > div")
        if (nav.nextElementSibling != grid || banner.nextElementSibling != nav)
            grid.before(banner, nav)
        if (info.parentElement != sidebar)
            sidebar.prepend(info)

        const user = getUserData(original.name)
        const content = JSON.stringify([
            user,
            ...[original.banner, ...original.info, ...original.buttons, original.affiliates].map(e => e?.outerHTML ?? "")
        ])
        if (content == lastContent)
            return
        lastContent = content
        render(original, user)
        updateScrolled()
        _logger.debug("updated legacy profile header")
    }
    keepAlive(update)
    twoColumns.addEventListener("change", update)
}


function findTabs(): HTMLElement {
    return document.querySelector<HTMLElement>("main [role=tablist]")
}


/**
 * Finds the parts of X's profile header, null if the page has none (yet).
 */
function findHeader(): OriginalHeader {
    const name = document.querySelector("main h1")?.closest<HTMLElement>("div.items-start")
    const tabs = findTabs()
    // name and avatar are the first of the lines (bio, items, ...)
    const lines = name?.parentElement?.parentElement
    const avatar = lines?.querySelector<HTMLElement>(".x-avatar")?.closest<HTMLElement>("a, button")
    if (!tabs || !avatar)
        return null

    // the smallest element with both the header and the tabs
    let root = lines.parentElement
    while (root && !root.contains(tabs))
        root = root.parentElement
    if (!root)
        return null
    const children = Array.from(root.children) as HTMLElement[]
    const blocks = children.slice(0, children.findIndex(e => e.contains(tabs)))

    const following = lines.querySelector<HTMLElement>(`a[href$="/following"]`)
    const info = (Array.from(lines.children).slice(1) as HTMLElement[])
        .filter(e => (!following || !e.contains(following)) && !e.querySelector(PREMIUM_LINK))
    return {
        banner: blocks.map(e => e.matches(`a[href$="/header_photo"]`)
            ? e : e.querySelector<HTMLElement>(`a[href$="/header_photo"]`)).find(e => e) ?? null,
        avatar,
        name,
        info: [name, ...info],
        // not <span>: the follow button has hidden ones that reserve the width of its other labels
        buttons: blocks.flatMap(e => Array.from(e.querySelectorAll<HTMLElement>(":is(a, button).x-button")))
            // the name can have a button to get verified
            .filter(e => !e.matches(PREMIUM_LINK) && ![name, ...info].some(line => line.contains(e))),
        following,
        followers: lines.querySelector<HTMLElement>(`a:is([href$="/verified_followers"], [href$="/followers"])`),
        affiliates: lines.querySelector<HTMLElement>(`a[href$="/affiliates"]`),
        blocks
    }
}


interface UserData {
    tweets?: number
    following?: number
    followers?: number
    avatarUrl?: string
    bannerUrl?: string
    squareAvatar?: boolean
}

/**
 * Reads the user of the profile from the data the app has loaded.
 * @param name the element of the name
 */
function getUserData(name: HTMLElement): UserData {
    try {
        const source = getRelaySource(name)
        for (let fiber = getFiber(name); source && fiber; fiber = fiber.return) {
            const id = fiber.memoizedProps?.user?.__id
            if (typeof id != "string")
                continue
            const user = source.get(id)
            const linked = (key: string) => user?.[key]?.__ref ? source.get(user[key].__ref) : null
            return {
                tweets: linked("tweet_counts")?.tweets,
                following: linked("relationship_counts")?.following,
                followers: linked("relationship_counts")?.followers,
                avatarUrl: linked("avatar")?.image_url,
                bannerUrl: linked("banner")?.image_url,
                squareAvatar: user?.profile_image_shape == "Square"
            }
        }
    } catch (e) {
        _logger.error("couldn't read the user of the profile", e)
    }
    return {}
}


function setOriginal(element: HTMLAnchorElement, original: HTMLElement): void {
    const href = original?.getAttribute("href")
    if (href)
        element.href = href
    if (original)
        _originals.set(element, original)
}


/**
 * Copies an element and remembers the originals of everything clickable in it.
 */
function copy(original: HTMLElement): HTMLElement {
    const element = original.cloneNode(true) as HTMLElement
    const originals = [original, ...Array.from(original.querySelectorAll<HTMLElement>("*"))]
    const copies = [element, ...Array.from(element.querySelectorAll<HTMLElement>("*"))]
    copies.forEach((e, i) => {
        e.removeAttribute("id")
        // hides images until the app notices that they are loaded, which never happens in the hidden original
        e.removeAttribute("data-loading")
        if (e.matches(CLICKABLE))
            _originals.set(e, originals[i])
        // the position is only for the original (see forwardClick)
        if (e.hasAttribute("data-gt2-legacy-profile-moved")) {
            e.removeAttribute("data-gt2-legacy-profile-moved")
            for (const property of ["position", "left", "top", "width", "height"])
                e.style.removeProperty(property)
        }
    })
    return element
}


/**
 * Forwards a click on a copy to the original element.
 */
function forwardClick(event: MouseEvent): void {
    const target = (event.target as Element).closest<HTMLElement>(CLICKABLE)
    const original = target && _originals.get(target)
    // links to other sites and new tabs work without the app
    if (!original || original.getAttribute("target") == "_blank"
        || (target.hasAttribute("href") && (event.ctrlKey || event.metaKey || event.shiftKey)))
        return
    event.preventDefault()
    event.stopPropagation()

    // menus open next to the original button
    if (target.matches("button")) {
        const rect = target.getBoundingClientRect()
        original.setAttribute("data-gt2-legacy-profile-moved", "")
        Object.assign(original.style, {
            position: "fixed", left: `${rect.left}px`, top: `${rect.top}px`,
            width: `${rect.width}px`, height: `${rect.height}px`
        })
    }
    original.click()
}
