import { Logger } from "../util/logger"
import { Settings } from "../util/settings"
import { getLocalizedString } from "../util/util"


const _logger = new Logger("component", "link-cards")


/**
 * Makes link cards (images that open an external site) easy to tell apart from photos.
 * The border comes from CSS. Here the "From example.com" line below the card is
 * replaced with where the card leads to ("↗ example.com").
 * Works on both the classic and the new UI.
 * @option highlightLinkCards
 */
export function initializeLinkCardHighlight(): void {
    if (!Settings.get("highlightLinkCards"))
        return

    let scheduled = false
    const update = () => {
        scheduled = false
        // classic UI: the card is [data-testid="card.wrapper"], followed by a box holding the "From …" link
        document.querySelectorAll(`[data-testid="card.wrapper"]`).forEach(wrapper => {
            const from = wrapper.nextElementSibling?.querySelector<HTMLAnchorElement>(`a[target=_blank]`)
            if (wrapper.querySelector(`a[target=_blank]`))
                highlight(wrapper, from)
        })
        // new UI: the card is a link holding the image, directly followed by the "From …" link
        document.querySelectorAll(`a[target=_blank]:has(img) + a[target=_blank]:not(:has(img))`).forEach(from => {
            highlight(from.previousElementSibling, from as HTMLAnchorElement)
        })
    }

    new MutationObserver(() => {
        if (scheduled)
            return
        scheduled = true
        setTimeout(update, 100)
    }).observe(document.documentElement, {
        childList: true,
        characterData: true,
        subtree: true,
        // t.co links are expanded later by changing only their href
        attributes: true,
        attributeFilter: ["href"],
    })
    update()
}


/**
 * Marks a link card and replaces its "From …" line with its destination.
 * The marks are data attributes, not classes: X re-renders the className of these
 * elements (which drops added classes without any childList change), but keeps other attributes.
 * Every step checks first, so that it never writes an unchanged value (that would wake the observer again).
 * @param card the card element
 * @param from the "From …" link below the card
 */
function highlight(card: Element, from: HTMLAnchorElement | null): void {
    if (!card.hasAttribute("data-gt2-link-card"))
        card.setAttribute("data-gt2-link-card", "")
    if (!from)
        return

    let host: string
    try {
        host = new URL(from.href).hostname.replace(/^www\./, "")
    } catch {
        return
    }
    // the element holding the text
    let label: Element = from
    while (label.children.length == 1)
        label = label.firstElementChild

    // The link can still be a t.co link (GT2 cannot always expand it, e.g. when it runs
    // isolated from the page in Firefox). X's own line names the site ("From example.com"),
    // so take the domain from there.
    if (isTwitterHost(host)) {
        const shown = label.textContent.match(/(?:[a-z0-9-]+\.)+[a-z]{2,}/i)?.[0]?.toLowerCase().replace(/^www\./, "")
        if (!shown || isTwitterHost(shown))
            return
        host = shown
    }
    const text = getLocalizedString("linkCardDestination").replace("$domain$", host)
    if (label.textContent != text) {
        label.textContent = text
        _logger.debug("link card destination:", host)
    }
    if (!from.hasAttribute("data-gt2-link-card-destination"))
        from.setAttribute("data-gt2-link-card-destination", "")
    // the new UI colors the text with an !important rule in a cascade layer, which beats our stylesheet
    for (const el of [from, label] as HTMLElement[]) {
        if (el.style.getPropertyValue("color") != "var(--color-accent)")
            el.style.setProperty("color", "var(--color-accent)", "important")
    }
}


function isTwitterHost(host: string): boolean {
    return host == "t.co" || host == "x.com" || host == "twitter.com"
}
