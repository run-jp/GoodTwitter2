import { Settings, SettingsKey } from "../util/settings"
import { getLocalizedString, hasLocalizedString, waitForElements } from "../util/util"
import Pickr from "@simonwep/pickr"
import { CLASSIC_FONTS, Font, FONTS, MAX_MAIN_WIDTH, MAX_RANKED_TRENDS, MAX_TRENDS, MIN_MAIN_WIDTH, SidebarBox } from "../constants"
import { Logger } from "../util/logger"
import { getSidebarOrder, moveSidebarBox } from "./sidebar-order"
import CheckSvg from "@icon/2022/check.svg"
import ChevronRightSvg from "@icon/2022/chevron-right.svg"
import WestSvg from "@icon/2022/west.svg"


const _logger = new Logger("component", "page-settings")

/** settings of which exactly one choice is active */
type RadioSetting = "font" | "trendsPlace" | "trendRankingPlace"

/**
 * Inserts the GT2 settings menu item into the list of subsettings.
 */
export function addSettingsMenuEntry(): void {
    const selector = `
        main section[aria-labelledby=root-header] div[role=tablist],
        main > div > div > div > div:last-child > div[role=tablist],
        main div[data-testid=loggedOutPrivacySection]`
    waitForElements(selector, e => {
        if (!document.querySelector(".gt2-toggle-settings")) {
            e.insertAdjacentHTML("beforeend", /*html*/`
                <a class="gt2-toggle-settings" href="/settings/gt2">
                    <div>
                        <span>GoodTwitter2</span>
                        ${ChevronRightSvg}
                    </div>
                </a>`)

            _logger.debug("added gt2 settings menu entry")

            e.addEventListener("click", event => {
            let target = event.target as Element
            let menuElement = target.closest(".gt2-toggle-settings")

            // toggle settings display
            if (menuElement) {
                event.preventDefault()
                window.history.pushState({}, "", menuElement.getAttribute("href"))
                addSettings()
            }

            // disable settings display again when clicking on another menu item
            else
                hideSettings()
            })
        }
    }, { waitOnce: false })
}


/**
 * Gets the HTML of a toggle setting.
 * @param name the name of the setting
 * @param additionalHtml additional HTML to add between the toggle and the description
 * @returns the HTML of the toggle setting
 */
// settings that also work on the new x.com web app
const NEW_UI_SETTINGS: SettingsKey[] = [
    "forceLatest",
    "forceAllNotifications",
    "biggerPreviews",
    "hideTranslateTweetButton",
    "tweetIconsPullLeft",
    "hideTweetGrokIcon",
    "showMediaWithContentWarnings",
    "hideMoreTweets",
    "stickySidebars",
    "smallSidebars",
    "widerMain",
    "profileMediaRedirect",
    "legacyProfile",
    "hideFollowSuggestions",
    "hideRelevantPeople",
    "hideAds",
    "hideGrokChatButtons",
    "favoriteLikes",
    "rosettaIcons",
    "squareAvatars",
    "font",
    "fontStroke",
    "leftSidebarOnly",
    "colorOverride",
    "birdIcon",
    "updateNotifications",
    "expandTcoShortlinks",
    "highlightLinkCards",
]


function getSettingToggleHtml(name: SettingsKey, additionalHtml=""): string {
    let description = `${name}Desc`
    const unsupported = document.documentElement.classList.contains("gt2-new-ui")
        && !NEW_UI_SETTINGS.includes(name)
    return /*html*/`
        <div class="gt2-setting ${unsupported ? "gt2-setting-new-ui-unsupported" : ""}">
            <div>
                <span>${getLocalizedString(name)}</span>
                <div class="gt2-setting-toggle ${Settings.get(name) ? "gt2-active" : ""}" data-setting-name="${name}">
                    <div class="gt2-icon-hover-dummy"></div>
                    <div>${CheckSvg}</div>
              </div>
            </div>
            ${unsupported ? /*html*/`<span class="gt2-setting-new-ui-note">${getLocalizedString("settingNotOnNewUi")}</span>` : ""}
            ${additionalHtml}
            ${hasLocalizedString(description) ? /*html*/`<span>${getLocalizedString(description)}</span>` : ""}
        </div>`
}


/**
 * Gets the HTML of a selection setting.
 * @param settingName the name of the setting
 * @param options the options of the setting
 * @returns the HTML of the selection setting
 */
function getSettingSelectionHtml(settingName: SettingsKey, options: string[]): string {
    let html = ""
    for (let [index, option] of options.entries()) {
        let sel = Math.pow(2, index)
        let isActive = ((Settings.get(settingName) as number) & sel) == sel
        html += /*html*/`
            <div>
                <span>${getLocalizedString(option)}</span>
                <div class="gt2-setting-toggle ${isActive ? "gt2-active" : ""}" data-sel="${sel}">
                    <div class="gt2-icon-hover-dummy"></div>
                    <div>${CheckSvg}</div>
                </div>
            </div>`
    }

    return /*html*/`<div data-setting-name="${settingName}">${html}</div>`
}


/**
 * Gets the HTML of an input for a number of trends.
 * @param settingName the name of the setting
 * @param max the largest number
 * @returns the HTML of the input
 */
function getTrendsInputHtml(settingName: SettingsKey, max: number): string {
    return /*html*/`
        <div class="gt2-setting-input" data-setting-name="${settingName}">
            <input type="number" min="1" max="${max}" step="1" value="${Settings.get(settingName)}">${getLocalizedString("trendsUnit")}
        </div>`
}


/**
 * Gets the HTML of a setting of which exactly one choice is active.
 * @param name the name of the setting
 * @param active the active choice
 * @param choices the choices with their labels
 * @param additionalHtml additional HTML to add below the choices
 * @param isUnsupported if the setting does not work on the current web app
 * @returns the HTML of the setting
 */
function getRadioSettingHtml(
    name: RadioSetting, active: string, choices: [string, string][], additionalHtml="", isUnsupported=false
): string {
    const choicesHtml = choices.map(([choice, label]) => /*html*/`
        <div
            class="gt2-setting-radio ${choice == active ? "gt2-active" : ""}"
            role="radio"
            aria-checked="${choice == active}"
            tabindex="0"
            data-choice="${choice}"
        >
            <div></div>
            <span>${label}</span>
        </div>`)

    return /*html*/`
        <div class="gt2-setting ${isUnsupported ? "gt2-setting-new-ui-unsupported" : ""}">
            <div><span>${getLocalizedString(name)}</span></div>
            ${isUnsupported ? /*html*/`<span class="gt2-setting-new-ui-note">${getLocalizedString("settingNotOnNewUi")}</span>` : ""}
            <span>${getLocalizedString(`${name}Desc`)}</span>
            <div class="gt2-setting-radios" role="radiogroup" data-radio-name="${name}">${choicesHtml.join("")}</div>
            ${additionalHtml}
        </div>`
}


/**
 * Gets the HTML of the font setting.
 * @option font
 * @returns the HTML of the setting
 */
function getFontSettingHtml(): string {
    return getRadioSettingHtml("font", Settings.get("font"), FONTS.map(font => [
        font,
        getLocalizedString(`font${font.charAt(0).toUpperCase()}${font.slice(1)}`)
            + (font == "classic" ? /*html*/` <small>${CLASSIC_FONTS}</small>` : "")
    ]), /*html*/`
        <div class="gt2-setting-input" data-setting-name="fontOverrideValue">
            <input type="text">
        </div>`)
}


/**
 * Gets the HTML of the choice where the recommended trends or the trend ranking are shown.
 * @option hideTrends, leftTrends
 * @option trendRanking, leftTrendRanking
 * @returns the HTML of the setting
 */
function getPlaceSettingHtml(name: "trendsPlace" | "trendRankingPlace", additionalHtml=""): string {
    const isHidden = name == "trendsPlace" ? Settings.get("hideTrends") : !Settings.get("trendRanking")
    const isLeft = Settings.get(name == "trendsPlace" ? "leftTrends" : "leftTrendRanking")
    // x.com itself has no trend ranking in the sidebar
    const defaults: Record<string, string> = name == "trendsPlace"
        ? { left: "defaultOfGt2", right: "defaultOfX" }
        : { hidden: "defaultOfGt2" }
    const choices: [string, string][] = [
        ["left", getLocalizedString("placeLeft")],
        ["right", getLocalizedString("placeRight")],
        ["hidden", getLocalizedString("placeHidden")]
    ]
    return getRadioSettingHtml(name, isHidden ? "hidden" : isLeft ? "left" : "right", choices.map(([choice, label]) => [
        choice,
        defaults[choice] ? `${label} ${getLocalizedString(defaults[choice])}` : label
    ]), additionalHtml, name == "trendRankingPlace" && document.documentElement.classList.contains("gt2-new-ui"))
}


/**
 * Gets the HTML of the setting for the order of the sidebar boxes.
 * @option sidebarOrder
 * @returns the HTML of the setting
 */
function getSidebarOrderHtml(): string {
    const unsupported = document.documentElement.classList.contains("gt2-new-ui")
    return /*html*/`
        <div class="gt2-setting ${unsupported ? "gt2-setting-new-ui-unsupported" : ""}">
            <div><span>${getLocalizedString("sidebarOrder")}</span></div>
            ${unsupported ? /*html*/`<span class="gt2-setting-new-ui-note">${getLocalizedString("settingNotOnNewUi")}</span>` : ""}
            <span>${getLocalizedString("sidebarOrderDesc")}</span>
            <div class="gt2-setting-order">
                <ol></ol>
                <button type="button" data-action="reset">${getLocalizedString("sidebarOrderReset")}</button>
            </div>
        </div>`
}


/**
 * Shows the current order of the sidebar boxes in the settings.
 * @option sidebarOrder
 */
function updateSidebarOrderList(): void {
    const setting = document.querySelector(".gt2-setting-order")
    if (!setting)
        return
    const order = getSidebarOrder()
    setting.querySelector("ol").innerHTML = order.map((box, i) => {
        const label = getLocalizedString(`sidebarBox${box.charAt(0).toUpperCase()}${box.slice(1)}`)
        return /*html*/`
            <li data-box="${box}">
                <span>${label}</span>
                <button type="button" data-action="up" aria-label="${label}: ${getLocalizedString("moveUp")}" ${i == 0 ? "disabled" : ""}>▲</button>
                <button type="button" data-action="down" aria-label="${label}: ${getLocalizedString("moveDown")}" ${i == order.length - 1 ? "disabled" : ""}>▼</button>
            </li>`
    }).join("")
    setting.querySelector<HTMLButtonElement>("[data-action=reset]").disabled = !Settings.get("sidebarOrder")
}


/**
 * Handler for clicks on the buttons of the order of the sidebar boxes.
 * @option sidebarOrder
 * @param event the mouse event
 */
function sidebarOrderClickHandler(event: MouseEvent): void {
    const action = (event.target as Element).closest("button")?.getAttribute("data-action")
    if (!action)
        return
    if (action == "reset") {
        Settings.set("sidebarOrder", "")
        updateSidebarOrderList()
        return
    }

    const box = (event.target as Element).closest("li").getAttribute("data-box") as SidebarBox
    moveSidebarBox(box, action == "up" ? -1 : 1)
    updateSidebarOrderList()
    // the list is rendered anew: keep the focus, so that a box can be moved on with the keyboard
    const buttons = document.querySelectorAll<HTMLButtonElement>(`.gt2-setting-order [data-box=${box}] button`)
    const button = Array.from(buttons).find(b => b.getAttribute("data-action") == action)
    ;(button.disabled ? Array.from(buttons).find(b => b != button) : button).focus()
}


/**
 * Gets the HTML of the GT2 settings page.
 * @returns the HTML of the settings page
 */
function getSettingsHtml(): string {
    return /*html*/`
        <div class="gt2-settings-header">
            <div class="gt2-settings-back">
                <div class="gt2-icon-hover-dummy"></div>
                ${WestSvg}
            </div>
            GoodTwitter2 v${GM_info.script.version}
        </div>
        <div class="gt2-settings">
            <div class="gt2-settings-sub-header">${getLocalizedString("settingsHeaderFontColor")}</div>
            ${getFontSettingHtml()}
            ${getSettingToggleHtml("fontStroke", /*html*/`
                <div class="gt2-setting-input" data-setting-name="fontStrokeValue">
                    <input type="number" min="0" max="2" step="0.1" value="${Settings.get("fontStrokeValue")}">px
                </div>`)}
            ${getSettingToggleHtml("colorOverride", `<div class="gt2-pickr"></div>`)}
            <div class="gt2-settings-separator"></div>

            <div class="gt2-settings-sub-header">${getLocalizedString("settingsHeaderIcons")}</div>
            ${getSettingToggleHtml("birdIcon")}
            ${getSettingToggleHtml("squareAvatars")}
            ${getSettingToggleHtml("rosettaIcons")}
            ${getSettingToggleHtml("favoriteLikes")}
            ${getSettingToggleHtml("tweetIconsPullLeft")}
            ${getSettingToggleHtml("hideTweetGrokIcon")}
            ${getSettingToggleHtml("hideGrokChatButtons")}
            ${getSettingToggleHtml("hideTranslateTweetButton")}
            <div class="gt2-settings-separator"></div>

            <div class="gt2-settings-sub-header">${getLocalizedString("settingsHeaderImagesLinks")}</div>
            ${getSettingToggleHtml("expandTcoShortlinks")}
            ${getSettingToggleHtml("highlightLinkCards")}
            ${getSettingToggleHtml("biggerPreviews")}
            ${getSettingToggleHtml("showMediaWithContentWarnings", /*html*/`
                <div
                    data-multi-selection-name="showMediaWithContentWarningsBox"
                    class="gt2-settings-multi-selection ${Settings.get("showMediaWithContentWarnings") ? "" : "gt2-hidden"}"
                >
                    ${getSettingSelectionHtml("showMediaWithContentWarningsSel", [
                        "contentWarningNudity",
                        "contentWarningViolence",
                        "contentWarningSensitiveContent"
                    ])}
                </div>`)}
            <div class="gt2-settings-separator"></div>

            <div class="gt2-settings-sub-header">${getLocalizedString("settingsHeaderWidth")}</div>
            ${getSettingToggleHtml("widerMain", /*html*/`
                <div class="gt2-setting-input" data-setting-name="widerMainWidth">
                    <input type="number" min="${MIN_MAIN_WIDTH}" max="${MAX_MAIN_WIDTH}" step="10" value="${Settings.get("widerMainWidth")}">px
                </div>`)}
            ${getSettingToggleHtml("smallSidebars")}
            <div class="gt2-settings-separator"></div>

            <div class="gt2-settings-sub-header">${getLocalizedString("settingsHeaderSidebars")}</div>
            ${getSettingToggleHtml("leftSidebarOnly")}
            ${getSettingToggleHtml("stickySidebars")}
            ${getSidebarOrderHtml()}
            <div class="gt2-settings-separator"></div>

            <div class="gt2-settings-sub-header">${getLocalizedString("settingsHeaderTrends")}</div>
            ${getPlaceSettingHtml("trendsPlace")}
            ${getSettingToggleHtml("trendsCount", getTrendsInputHtml("trendsCountValue", MAX_TRENDS))}
            ${getPlaceSettingHtml("trendRankingPlace", getTrendsInputHtml("trendRankingCount", MAX_RANKED_TRENDS))}
            <div class="gt2-settings-separator"></div>

            <div class="gt2-settings-sub-header">${getLocalizedString("settingsHeaderSuggestions")}</div>
            ${getSettingToggleHtml("hideFollowSuggestions", /*html*/`
                <div
                    data-multi-selection-name="hideFollowSuggestionsBox"
                    class="gt2-settings-multi-selection ${Settings.get("hideFollowSuggestions") ? "" : "gt2-hidden"}"
                >
                <div>
                    <div class="gt2-settings-selection-header">
                        ${getLocalizedString("panelCenterTimeline")}
                    </div>
                    ${getSettingSelectionHtml("hideFollowSuggestionsTimelineSel", [
                        "users",
                        "topics",
                        "navLists"
                    ])}
                </div>

                <div>
                    <div class="gt2-settings-selection-header">
                        ${getLocalizedString("panelRight")}
                    </div>
                    ${getSettingSelectionHtml("hideFollowSuggestionsSidebarSel", [
                        "users",
                        "topics"
                    ])}
                </div>

                <div>
                    <div class="gt2-settings-selection-header">
                        ${getLocalizedString("panelCenterProfile")}
                    </div>
                    ${getSettingSelectionHtml("hideFollowSuggestionsProfileSel", [
                        "users",
                    ])}
                </div>
            </div>`)}
            ${getSettingToggleHtml("hideRelevantPeople", /*html*/`
                <div
                    data-multi-selection-name="hideRelevantPeopleBox"
                    class="gt2-settings-multi-selection ${Settings.get("hideRelevantPeople") ? "" : "gt2-hidden"}"
                >
                    ${getSettingSelectionHtml("hideRelevantPeopleSel", [
                        "panelCenter",
                        "panelRight"
                    ])}
                </div>`)}
            ${getSettingToggleHtml("hideMoreTweets")}
            ${getSettingToggleHtml("hideAds")}
            <div class="gt2-settings-separator"></div>

            <div class="gt2-settings-sub-header">${getLocalizedString("settingsHeaderPages")}</div>
            ${getSettingToggleHtml("forceLatest")}
            ${getSettingToggleHtml("forceAllNotifications")}
            ${getSettingToggleHtml("profileMediaRedirect")}
            ${getSettingToggleHtml("legacyProfile")}
            <div class="gt2-settings-separator"></div>

            <div class="gt2-settings-sub-header">${getLocalizedString("settingsHeaderNotices")}</div>
            ${getSettingToggleHtml("updateNotifications")}
        </div>`
}


/**
 * Adds the GT2 settings.
 * TODO (does not yet work on screens smaller than 1050px)
 */
export function addSettings(): void {
    if (document.querySelector(".gt2-settings")) {
        document.querySelectorAll(".gt2-settings-header, .gt2-settings")
            .forEach(e => e.classList.remove("gt2-hidden"))
        return
    }

    waitForElements(`main a[href="/settings/about"]`, () => {
        // add gt2 settings html to page
        let settingsContainer = document.querySelector("main section[aria-labelledby=detail-header]")
        if (settingsContainer) {
            renderSettings(settingsContainer, "afterbegin")
        } else {
            settingsContainer = document.querySelector("main > div > div > div")
            settingsContainer.insertAdjacentHTML("beforeend", "<section></section>")
            renderSettings(settingsContainer.lastElementChild, "afterbegin")
        }
        _logger.debug(`added gt2 settings to `, settingsContainer)
    })
}


/**
 * Inserts the GT2 settings (header and settings list) and attaches their event handlers.
 * @param container the element to insert the settings into
 * @param position where to insert them
 */
export function renderSettings(container: Element, position: InsertPosition): void {
    container.insertAdjacentHTML(position, getSettingsHtml())

    // add color pickr
    initializeColorPickr()

    // disable toggles
    disableTogglesIfNeeded()


    // event handlers

    // click on the back button
    document.querySelector(".gt2-settings-back")
        ?.addEventListener("click", () => window.history.back())

    // handler for the toggles
    document.querySelectorAll(".gt2-setting-toggle")
        .forEach(e => e.addEventListener("click", toggleClickHandler))

    // handler for the choices
    document.querySelectorAll(".gt2-setting-radio").forEach(e => {
        e.addEventListener("click", () => selectRadio(e))
        e.addEventListener("keydown", (event: KeyboardEvent) => {
            if (event.key == " " || event.key == "Enter") {
                event.preventDefault()
                selectRadio(e)
            }
        })
    })

    // handler for the order of the sidebar boxes
    document.querySelector(".gt2-setting-order")
        ?.addEventListener("click", sidebarOrderClickHandler)

    // set as a property, because a font name can have quotes
    document.querySelectorAll<HTMLInputElement>("[data-setting-name=fontOverrideValue] input")
        .forEach(e => e.value = Settings.get("fontOverrideValue"))

    // handler for inputs
    document.querySelectorAll(".gt2-setting-input input")
        .forEach(e => e.addEventListener("input", inputHandler))
}


/**
 * Hides the GT2 settings.
 */
export function hideSettings(): void {
    document.querySelectorAll(".gt2-settings-header, .gt2-settings")
        .forEach(e => e.classList.add("gt2-hidden"))
}


/**
 * Initializes the color pickr.
 */
function initializeColorPickr(): void {
    Pickr.create({
        el: ".gt2-pickr",
        theme: "classic",
        lockOpacity: true,
        useAsButton: true,
        appClass: "gt2-color-override-pickr",
        inline: true,
        default: `rgb(${Settings.get("colorOverrideValue")})`,
        components: {
            preview: true,
            hue: true,
            interaction: {
                hex: true,
                rgba: true,
                hsla: true,
                hsva: true,
                cmyk: true,
                input: true
            }
        }
    })
        .on("change", (color: Pickr.HSVaColor) => {
            let val = color.toRGBA().toString(0).slice(5, -4)
            Settings.set("colorOverrideValue", val)
            _logger.debug(`color picked: ${val}`)
        })

    _logger.debug("color pickr initialized.")
}


/**
 * Disables toggles and elements if they are not needed.
 */
function disableTogglesIfNeeded(): void {
    // the default order depends on other settings
    updateSidebarOrderList()

    // the number of recommended trends is not needed when they are hidden
    document.querySelector("div.gt2-setting-toggle[data-setting-name=trendsCount]")
        ?.classList.toggle("gt2-disabled", Settings.get("hideTrends"))

    // @option trendsCount
    hideBasedOnToggle("trendsCount", "[data-setting-name=trendsCountValue]")

    // @option trendRanking
    hideBasedOnToggle("trendRanking", "[data-setting-name=trendRankingCount]")

    // @option font: the font name is only needed for a custom font
    document.querySelector("[data-setting-name=fontOverrideValue]")
        ?.classList.toggle("gt2-hidden", Settings.get("font") != "custom")

    // @option widerMain
    hideBasedOnToggle("widerMain", "[data-setting-name=widerMainWidth]")

    // @option fontStroke
    hideBasedOnToggle("fontStroke", "[data-setting-name=fontStrokeValue]")

    // @option colorOverride: hide color input if colorOverride is disabled
    hideBasedOnToggle("colorOverride", ".gt2-color-override-pickr")

    // @option hideFollowSuggestions
    hideBasedOnToggle("hideFollowSuggestions", "[data-multi-selection-name=hideFollowSuggestionsBox]")

    // @option hideRelevantPeople
    hideBasedOnToggle("hideRelevantPeople", "[data-multi-selection-name=hideRelevantPeopleBox]")

    // @option showMediaWithContentWarnings
    hideBasedOnToggle("showMediaWithContentWarnings", "[data-multi-selection-name=showMediaWithContentWarningsBox]")
}


/**
 * Hides elements based on the state of a toggle.
 * @param toggle the name of the toggle
 * @param selector the selector of the element to hide
 */
function hideBasedOnToggle(toggle: SettingsKey, selector: string): void {
    let target = document.querySelector(selector)

    if (!target) {
        _logger.warn(`Element with selector "${selector}" does not exist (yet)`)
        return
    }

    let isHidden = target.classList.contains("gt2-hidden")

    if (Settings.get(toggle) && isHidden) {
        target.classList.remove("gt2-hidden")
        _logger.debug(`revealed component `, target)
    } else if (!Settings.get(toggle) && !isHidden) {
        target.classList.add("gt2-hidden")
        _logger.debug(`hid component `, target)
    }
}


/**
 * Handler for click events on a toggle.
 * @param event the mouse event
 */
function toggleClickHandler(event: MouseEvent): void {
    let toggle = event.target as Element
    toggle = toggle.closest(".gt2-setting-toggle")

    // disabled
    if (toggle.classList.contains("gt2-disabled"))
        return

    // ui
    toggle.classList.toggle("gt2-active")

    let settingName = toggle.closest("[data-setting-name]").getAttribute("data-setting-name") as SettingsKey
    let settingSel = toggle.getAttribute("data-sel")

    // multi selection
    if (settingSel) {
        Settings.xor(settingName, parseInt(settingSel))
        _logger.debug(`setting selection changed: ${settingName} = ${Settings.get(settingName)}`)
    }

    // normal toggle
    else {
        Settings.toggle(settingName as SettingsKey)
        _logger.debug(`setting toggled: ${settingName}`)
    }

    // disable toggles if needed
    disableTogglesIfNeeded()
}


/**
 * Selects one of several choices.
 * @param radio the element of the choice
 */
function selectRadio(radio: Element): void {
    const group = radio.closest("[data-radio-name]")
    const choice = radio.getAttribute("data-choice")
    group.querySelectorAll(".gt2-setting-radio").forEach(e => {
        e.classList.toggle("gt2-active", e == radio)
        e.setAttribute("aria-checked", (e == radio).toString())
    })

    switch (group.getAttribute("data-radio-name") as RadioSetting) {
        case "font":
            Settings.set("font", choice as Font)
            break
        // the side is kept when the box is hidden
        case "trendsPlace":
            if (choice != "hidden")
                Settings.set("leftTrends", choice == "left")
            Settings.set("hideTrends", choice == "hidden")
            break
        case "trendRankingPlace":
            if (choice != "hidden")
                Settings.set("leftTrendRanking", choice == "left")
            Settings.set("trendRanking", choice != "hidden")
            break
    }
    disableTogglesIfNeeded()
}


/**
 * Handler for input events on text fields.
 * @param event the event
 */
function inputHandler(event: InputEvent): void {
    let target = event.target as HTMLInputElement
    let settingName = target.closest("[data-setting-name]").getAttribute("data-setting-name")
    Settings.set(settingName as SettingsKey, target.value)
    _logger.debug(`setting value changed: ${settingName} = ${target.value}`)
}
