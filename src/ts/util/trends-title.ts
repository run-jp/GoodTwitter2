import { getLanguage } from "./util"


/**
 * The classic heading of the trends ("Trends for you").
 *
 * Only the languages whose classic wording is known are listed; the others
 * keep the current heading of X.
 */
const CLASSIC_TRENDS_TITLES: Record<string, string> = {
    en: "Trends for you",
    ja: "おすすめトレンド"
}


/**
 * Shows the classic heading of the trends, if it is known for the current language.
 *
 * The heading of X stays in the DOM and is replaced by css
 * (`html[data-gt2-trends-title]`), so that X can still update it.
 */
export function applyClassicTrendsTitle(): void {
    const root = document.documentElement
    const title = CLASSIC_TRENDS_TITLES[getLanguage()]
    if (!title) {
        delete root.dataset.gt2TrendsTitle
        return
    }
    if (root.dataset.gt2TrendsTitle != title) {
        root.dataset.gt2TrendsTitle = title
        root.style.setProperty("--gt2-trends-title", JSON.stringify(title))
    }
}
