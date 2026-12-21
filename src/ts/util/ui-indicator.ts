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

    // copy the look of the copyright line, which is the last item
    const copyright = footer.lastElementChild
    const indicator = document.createElement("span")
    indicator.className = `${copyright?.className ?? ""} gt2-ui-indicator`
    indicator.textContent = `GoodTwitter2: ${getLocalizedString(newUi ? "uiIndicatorNew" : "uiIndicatorOld")}`
    footer.append(indicator)
}
