import { getLocalizedString } from "./util"


/**
 * Appends "(old UI)" / "(new UI)" to the copyright line in the right sidebar footer,
 * e.g. "© 2026 X Corp. (new UI)".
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

    const copyright = Array.from(footer.children).find(e => e.textContent.includes("©"))
    if (!copyright)
        return

    // inside the copyright element, so it shares its font and doesn't change the footer's layout
    const indicator = document.createElement("span")
    indicator.className = "gt2-ui-indicator"
    indicator.textContent = ` (${getLocalizedString(newUi ? "uiIndicatorNew" : "uiIndicatorOld")})`
    copyright.append(indicator)
}
