import { getLocalizedString } from "./util"


/**
 * Adds a line like "GoodTwitter2: Old UI" below the footer links in the right sidebar.
 *
 * X switches accounts between its old and new frontends, which look the same with GT2 on,
 * so this shows which one is active (also useful for bug reports).
 * Idempotent: call it again whenever the footer may have been rendered again.
 * @param newUi whether the new x.com web app is active
 */
export function addUiIndicatorToFooter(newUi: boolean): void {
    const footer = document.querySelector<HTMLElement>(`nav:has(a[href*="/tos"]):not(.gt2-nav)`)
    if (!footer || footer.querySelector(".gt2-ui-indicator"))
        return

    // copy the look of the first footer item (a wrapper with a link in it), so that
    // font and left edge match the links. The copyright line has its own indent.
    const item = footer.firstElementChild
    const link = item?.querySelector("a")

    const indicator = document.createElement(item?.tagName == "DIV" ? "div" : "span")
    indicator.className = `${item?.className ?? ""} gt2-ui-indicator`
    // on its own line
    indicator.style.flexBasis = "100%"

    const label = document.createElement("span")
    label.className = link?.className ?? ""
    label.style.cursor = "default"
    // the old UI colors links with a rule for <a>, which a <span> doesn't get
    if (link)
        label.style.color = getComputedStyle(link).color
    label.style.textDecoration = "none"
    label.textContent = `GoodTwitter2: ${getLocalizedString(newUi ? "uiIndicatorNew" : "uiIndicatorOld")}`
    indicator.append(label)

    footer.append(indicator)
}
