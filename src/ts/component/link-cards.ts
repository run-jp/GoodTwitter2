import { Logger } from "../util/logger"
import { Settings } from "../util/settings"
import { getLocalizedString } from "../util/util"


const _logger = new Logger("component", "link-cards")


/**
 * Makes link cards (images that open an external site) easy to tell apart from photos.
 * The border comes from CSS. Here the "From example.com" line below the card is
 * replaced with where the card leads to ("↗ example.com").
 * Small cards (with a small image or none) have no such line, but name the site inside the card.
 * Works on both the classic and the new UI. Turning the option off restores the line.
 * @option highlightLinkCards
 */
export function initializeLinkCardHighlight(): void {
    let scheduled = false
    const update = () => {
        scheduled = false
        if (!Settings.get("highlightLinkCards"))
            return
        // classic UI: the card is [data-testid="card.wrapper"], followed by a box holding the "From …" link
        document.querySelectorAll(`[data-testid="card.wrapper"]`).forEach(wrapper => {
            // several images: every slide is a link of its own, and the "From …" line is a button without a link
            const slides = wrapper.querySelectorAll(`[data-testid="ScrollSnap-List"] a[target=_blank]:has(img)`)
            if (slides.length) {
                // marked before the slides were there
                if (wrapper.hasAttribute("data-gt2-link-card"))
                    wrapper.removeAttribute("data-gt2-link-card")
                const button = wrapper.nextElementSibling?.querySelector<HTMLElement>("a[target=_blank], button")
                slides.forEach(card => highlight(card, button))
                return
            }
            const from = wrapper.nextElementSibling?.querySelector<HTMLAnchorElement>(`a[target=_blank]`)
            const link = wrapper.querySelector<HTMLAnchorElement>(`a[target=_blank]`)
            // small card: no line below, the first line inside the card is the domain
            const domain = wrapper.querySelector<HTMLElement>(`[data-testid="card.layoutSmall.detail"] > :first-child:not(:only-child)`)
            if (link)
                highlight(wrapper, from ?? domain, link)
        })
        // new UI: the card is a link holding the image, directly followed by the "From …" link
        document.querySelectorAll(`a[target=_blank]:has(img) + a[target=_blank]:not(:has(img))`).forEach(from => {
            highlight(from.previousElementSibling, from as HTMLAnchorElement)
        })
        // new UI, small card: one link holding a square (image or icon) and the texts, the first one is the domain
        document.querySelectorAll<HTMLAnchorElement>(`article a[target=_blank]:has(> .aspect-square)`).forEach(card => {
            const domain = card.querySelector<HTMLElement>(`:scope > .aspect-square + div > :first-child:not(:only-child)`)
            if (domain)
                highlight(card, domain, card)
        })
        // new UI, several images: every slide is a link of its own, the "From …" link follows the whole carousel
        document.querySelectorAll(`:has([data-card-slide] a[target=_blank]) + a[target=_blank]:not(:has(img))`).forEach(from => {
            from.previousElementSibling.querySelectorAll(`[data-card-slide] a[target=_blank]:has(img)`).forEach(card => {
                highlight(card, from as HTMLAnchorElement)
            })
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
    Settings.onChange(key => {
        if (key != "highlightLinkCards")
            return
        if (Settings.get(key))
            update()
        else
            restoreLabels()
    })
    update()
}


/** The replaced "From …" lines: the element holding the text, our text and X's text. */
const _labels = new WeakMap<Element, { label: Element, text: string, original: string }>()

/** The inline colors that X gave the elements of these lines. */
const _colors = new WeakMap<HTMLElement, { value: string, priority: string }>()

/**
 * Puts the "From …" lines of X back. The marks of the cards can stay, their style depends on the option.
 */
function restoreLabels(): void {
    document.querySelectorAll<HTMLElement>("[data-gt2-link-card-destination]").forEach(from => {
        const replaced = _labels.get(from)
        if (replaced && replaced.label.textContent == replaced.text)
            replaced.label.textContent = replaced.original
        for (const el of [from, replaced?.label as HTMLElement]) {
            const color = _colors.get(el)
            if (color?.value)
                el.style.setProperty("color", color.value, color.priority)
            else
                el?.style.removeProperty("color")
        }
        from.removeAttribute("data-gt2-link-card-destination")
    })
}


/**
 * Marks a link card and replaces its "From …" line with its destination.
 * The marks are data attributes, not classes: X re-renders the className of these
 * elements (which drops added classes without any childList change), but keeps other attributes.
 * Every step checks first, so that it never writes an unchanged value (that would wake the observer again).
 * @param card the card element
 * @param from the "From …" link (or button) below the card, or the domain inside a small card
 * @param link the link to take the destination from if `from` is not a link itself
 */
function highlight(card: Element, from: HTMLElement | null, link?: HTMLAnchorElement): void {
    if (!card.hasAttribute("data-gt2-link-card"))
        card.setAttribute("data-gt2-link-card", "")
    if (!from)
        return

    let host = ""
    const target = from instanceof HTMLAnchorElement ? from : link
    if (target) {
        try {
            host = new URL(target.href).hostname.replace(/^www\./, "")
        } catch {
            return
        }
    }
    // the element holding the text
    let label: Element = from
    while (label.children.length == 1)
        label = label.firstElementChild

    // The link can still be a t.co link (GT2 cannot always expand it, e.g. when it runs
    // isolated from the page in Firefox). X's own line names the site ("From example.com"),
    // so take the domain from there. The same goes for the buttons, which have no link.
    if (!host || isTwitterHost(host)) {
        const shown = label.textContent.match(/(?:[a-z0-9-]+\.)+[a-z]{2,}/i)?.[0]?.toLowerCase().replace(/^www\./, "")
        if (!shown || isTwitterHost(shown))
            return
        host = shown
    }
    const text = getLocalizedString("linkCardDestination").replace("$domain$", host)
    if (label.textContent != text) {
        // our own text is replaced when the destination gets known later
        const previous = _labels.get(from)
        const original = previous?.text == label.textContent ? previous.original : label.textContent
        _labels.set(from, { label, text, original })
        label.textContent = text
        _logger.debug("link card destination:", host)
    }
    if (!from.hasAttribute("data-gt2-link-card-destination"))
        from.setAttribute("data-gt2-link-card-destination", "")
    // the new UI colors the text with an !important rule in a cascade layer, which beats our stylesheet
    for (const el of [from, label] as HTMLElement[]) {
        if (el.style.getPropertyValue("color") != "var(--color-accent)") {
            _colors.set(el, { value: el.style.getPropertyValue("color"), priority: el.style.getPropertyPriority("color") })
            el.style.setProperty("color", "var(--color-accent)", "important")
        }
    }
}


function isTwitterHost(host: string): boolean {
    return host == "t.co" || host == "x.com" || host == "twitter.com"
}
