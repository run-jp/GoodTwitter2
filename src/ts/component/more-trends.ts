import { ESidebar, MAX_RANKED_TRENDS, MAX_TRENDS } from "../constants"
import { addLinkClickHandler } from "../util/location.page"
import { Logger } from "../util/logger"
import { requestTrends, TrendsType } from "../util/request"
import { Settings } from "../util/settings"
import { getLocalizedString, getSidebarType, isSet } from "../util/util"


const _logger = new Logger("component/more-trends")

/** the trends are requested again after this time (ms), like x.com does it with its own trends */
const MAX_AGE = 5 * 60 * 1000

/** x.com also does it each time the tab is shown again, here at least this time (ms) has to be between */
const MIN_AGE = 30 * 1000

const _cache: Record<TrendsType, { trends: TwitterApi.v2.Trend[], requestedAt: number }> = {
    personalized: { trends: [], requestedAt: 0 },
    ranking: { trends: [], requestedAt: 0 }
}


/**
 * Changes how many trends the sidebar shows, and adds a box with the trend ranking below them.
 *
 * The elements of x.com stay as they are. If a request fails, only the trends of x.com are shown.
 * @option trendsCount
 * @option trendRanking
 */
export function initializeMoreTrends(): void {
    const update = () => {
        updateTrends()
        updateRanking()
    }
    // not with waitForElements: it hands every element to one caller only (see handleTrends),
    // and x.com updates its trends later on
    new MutationObserver(update).observe(document.documentElement, { childList: true, subtree: true })
    Settings.onChange(update)
    update()

    // keep the trends up to date, but not while the tab is hidden
    setInterval(() => refresh(MAX_AGE), 10 * 1000)
    document.addEventListener("visibilitychange", () => refresh(MIN_AGE))

    /**
     * Requests the trends that are shown again.
     * @param age only if the last request is at least this time (ms) ago
     */
    function refresh(age: number): void {
        if (document.hidden)
            return
        if (document.querySelector(".gt2-more-trends"))
            request("personalized", age)
        if (document.querySelector(".gt2-trend-ranking"))
            request("ranking", age)
    }


    /**
     * Requests trends, and updates the sidebar with them.
     * @param age only if the last request is at least this time (ms) ago
     */
    function request(type: TrendsType, age: number): void {
        const cache = _cache[type]
        if (Date.now() - cache.requestedAt < age)
            return
        cache.requestedAt = Date.now()
        requestTrends(type, trends => {
            // rather keep outdated trends than none
            if (trends.length > 0)
                cache.trends = trends
            update()
        })
    }


    /**
     * Gets the trends of the last request.
     * @param isNew if the sidebar was rendered anew, so that outdated trends are requested again
     */
    function getTrends(type: TrendsType, isNew: boolean): TwitterApi.v2.Trend[] {
        if (isNew)
            request(type, MAX_AGE)
        return _cache[type].trends
    }


    /**
     * Adds trends below those of x.com or hides some of them, until the chosen number is reached.
     * Ads don't count. Only changes the DOM if needed, because it runs on every change.
     * @option trendsCount
     */
    function updateTrends(): void {
        const section = document.querySelector(".gt2-sidebar-element-trends section")
        let box = section?.querySelector<HTMLElement>(".gt2-more-trends")
        const enabled = Settings.get("trendsCount") && !Settings.get("hideTrends")
        const count = enabled ? getCount("trendsCountValue", MAX_TRENDS) : Infinity

        const own = Array.from(section?.querySelectorAll<HTMLElement>("[data-testid=trend]") ?? [])
        const organic = own.filter(e => !e.hasAttribute("data-gt2-ad"))
        own.forEach(trend => {
            const isSurplus = organic.indexOf(trend) >= count
            if (trend.hasAttribute("data-gt2-surplus") != isSurplus)
                trend.toggleAttribute("data-gt2-surplus", isSurplus)
        })

        const lastRow = getRow(own[own.length - 1], section)
        if (!enabled || !lastRow || organic.length >= count) {
            box?.remove()
            return
        }

        const shown = organic.map(getTrendName)
        const more = getTrends("personalized", !box)
            .filter(t => !shown.includes(t.name))
            .slice(0, count - organic.length)
        if (more.length == 0) {
            box?.remove()
            return
        }

        const key = getKey(more, own)
        if (box?.dataset.trends != key) {
            box?.remove()
            box = document.createElement("div")
            box.className = "gt2-more-trends"
            box.dataset.trends = key
            copyTrendLook(box, own)
            box.append(...more.map(t => createTrend(t)))
            _logger.debug(`added ${more.length} trends`)
        }
        if (lastRow.nextElementSibling != box)
            lastRow.after(box)
    }


    /**
     * Shows the trend ranking in an own box, on the same pages as the trends of x.com (also if they
     * are hidden by hideTrends). If both are in the same sidebar, the ranking is right below the trends.
     * @option trendRanking
     * @option leftTrendRanking
     */
    function updateRanking(): void {
        let box = document.querySelector<HTMLElement>(".gt2-trend-ranking")
        const trendsBox = document.querySelector(".gt2-sidebar-element-trends")
        const sidebar = Settings.get("leftTrendRanking") && isSet(getSidebarType(), ESidebar.Left)
            ? document.querySelector(".gt2-left-sidebar")
            : document.querySelector(".gt2-right-sidebar")?.parentElement
        if (!Settings.get("trendRanking") || !trendsBox || !sidebar) {
            box?.remove()
            return
        }

        const trends = getTrends("ranking", !box)
            .slice(0, getCount("trendRankingCount", MAX_RANKED_TRENDS))
        if (trends.length == 0) {
            box?.remove()
            return
        }

        const own = Array.from(trendsBox.querySelectorAll<HTMLElement>("[data-testid=trend]"))
        // the text in the language of x.com
        const showMore = trendsBox.querySelector<HTMLElement>(`a[href^="/explore"]`)?.textContent.trim()
        const key = getKey(trends, own) + showMore
        if (box?.dataset.trends != key) {
            box?.remove()
            box = document.createElement("div")
            box.className = "gt2-trend-ranking"
            box.dataset.trends = key
            copyTrendLook(box, own)

            const title = document.createElement("h2")
            title.textContent = getLocalizedString("trendRankingTitle")
            box.append(title, ...trends.map((t, i) => createTrend(t, i + 1)))

            if (showMore) {
                const link = document.createElement("a")
                link.className = "gt2-trend-ranking-more"
                link.href = "/explore/tabs/trending"
                link.textContent = showMore
                addLinkClickHandler(link)
                box.append(link)
            }
            _logger.debug(`added the ranking with ${trends.length} trends`)
        }
        // the place among the other boxes is set by css (order)
        if (trendsBox.parentElement == sidebar) {
            if (trendsBox.nextElementSibling != box)
                trendsBox.after(box)
        }
        else if (box.parentElement != sidebar)
            sidebar.append(box)
    }
}


/**
 * Gets an entered number of trends.
 */
function getCount(key: "trendsCountValue" | "trendRankingCount", max: number): number {
    const entered = parseInt(Settings.get(key))
    return isNaN(entered) ? 10 : Math.min(Math.max(entered, 1), max)
}


/**
 * Gets the row of a trend, which is a sibling of the heading and the "Show more" link.
 */
function getRow(trend: HTMLElement | undefined, section: Element): Element | null {
    const list = section?.querySelector(":scope > div > div")
    let row: Element = trend
    while (row && row.parentElement != list)
        row = row.parentElement
    return row ?? null
}


/**
 * Gets the name of a trend of x.com.
 */
function getTrendName(trend: HTMLElement): string {
    return (trend.querySelector(":scope > div > div:nth-child(2)")?.textContent ?? "").trim()
}


/**
 * Gets the text lines (category, name) of a trend of x.com that is not an ad, if possible.
 */
function getLines(own: HTMLElement[]): HTMLElement[] {
    const trend = own.find(e => !e.hasAttribute("data-gt2-ad")) ?? own[0]
    return Array.from(trend?.querySelectorAll<HTMLElement>(":scope > div > div") ?? []).slice(0, 2)
}


/**
 * Gets a key that changes if a box has to be rendered anew.
 * @param trends the trends of the box
 * @param own the trends of x.com, whose look is copied
 */
function getKey(trends: TwitterApi.v2.Trend[], own: HTMLElement[]): string {
    return JSON.stringify([trends.map(t => t.name), getLines(own).map(e => e.className + e.getAttribute("style"))])
}


/**
 * Copies the look of the text lines of x.com, because it depends on the display settings there.
 * @param box the box to set the css variables on
 * @param own the trends of x.com
 */
function copyTrendLook(box: HTMLElement, own: HTMLElement[]): void {
    getLines(own).forEach((line, i) => {
        const name = ["context", "name"][i]
        // the first line has another element inside
        const style = getComputedStyle(line.querySelector("[dir]") ?? line)
        box.style.setProperty(`--${name}-color`, style.color)
        box.style.setProperty(`--${name}-size`, style.fontSize)
        box.style.setProperty(`--${name}-line-height`, style.lineHeight)
    })
}


/**
 * Creates the link of a trend.
 * @param trend the trend
 * @param rank the rank. If given, the trend is a single line with its rank and name
 */
function createTrend(trend: TwitterApi.v2.Trend, rank?: number): HTMLElement {
    const link = document.createElement("a")
    // same search as the other trends (see handleTrends)
    const query = trend.name.includes("#") ? trend.name : `"${trend.name.replace(/(^"|"$)/g, "")}"`
    link.href = `/search?q=${encodeURIComponent(query)}`

    for (const [name, text] of rank
        ? [["rank", rank.toString()], ["name", trend.name]]
        : [["context", trend.trendMetadata?.domainContext], ["name", trend.name]]
    ) {
        if (!text)
            continue
        const line = document.createElement("span")
        line.className = `gt2-more-trends-${name}`
        line.dir = "auto"
        line.textContent = text
        link.append(line)
    }
    addLinkClickHandler(link)
    return link
}
