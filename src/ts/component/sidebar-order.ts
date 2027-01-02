import { SIDEBAR_BOXES, SidebarBox } from "../constants"
import { Settings } from "../util/settings"


/**
 * Lines up the boxes of the sidebars in the chosen order.
 *
 * Each sidebar shows its boxes in the same order, whichever it holds. The elements are not moved,
 * the order is only given to the styles (--gt2-order-*, see style/component/sidebar.scss).
 * @option sidebarOrder
 */
export function initializeSidebarOrder(): void {
    const update = () => getSidebarOrder().forEach((box, i) => {
        // steps of 10: the profile consists of several elements
        document.documentElement.style.setProperty(`--gt2-order-${box}`, ((i + 1) * 10).toString())
    })
    Settings.onChange(key => {
        if (["sidebarOrder", "leftSidebarOnly", "leftTrends", "leftTrendRanking"].includes(key))
            update()
    })
    update()
}


/**
 * Gets the order of the boxes, from top to bottom.
 * @option sidebarOrder
 */
export function getSidebarOrder(): SidebarBox[] {
    const chosen = Settings.get("sidebarOrder").split(",")
        .filter((box, i, all): box is SidebarBox => SIDEBAR_BOXES.includes(box as SidebarBox) && all.indexOf(box) == i)
    if (chosen.length == 0)
        return getDefaultOrder()

    // boxes that the version that saved the order didn't know
    return [...chosen, ...SIDEBAR_BOXES.filter(box => !chosen.includes(box))]
}


/**
 * Gets the order that is used until the user changes it.
 */
function getDefaultOrder(): SidebarBox[] {
    // @option leftSidebarOnly: trends that are set to the left sidebar are right below the profile
    const top = SIDEBAR_BOXES.filter(box => Settings.get("leftSidebarOnly")
        && (box == "trends" && Settings.get("leftTrends") || box == "ranking" && Settings.get("leftTrendRanking")))
    const order = SIDEBAR_BOXES.filter(box => !top.includes(box))
    order.splice(order.indexOf("profile") + 1, 0, ...top)
    return order
}


/**
 * Moves a box up or down in the order.
 * @param box the box
 * @param offset -1: up, 1: down
 */
export function moveSidebarBox(box: SidebarBox, offset: -1 | 1): void {
    const order = getSidebarOrder()
    const from = order.indexOf(box)
    const to = from + offset
    if (to < 0 || to >= order.length)
        return
    order.splice(from, 1)
    order.splice(to, 0, box)
    Settings.set("sidebarOrder", order.join(","))
}
