import { Font, FONTS, GM_KEYS } from "../constants"

const INITIAL_SETTINGS = {
    // timeline
    forceLatest: false,
    forceAllNotifications: false,
    biggerPreviews: false,

    // tweets
    hideTranslateTweetButton: false,
    tweetIconsPullLeft: false,
    hideTweetGrokIcon: false,
    showMediaWithContentWarnings: false,
    showMediaWithContentWarningsSel: 7,
    hideMoreTweets: false,
    highlightLinkCards: false,

    // sidebars
    leftSidebarOnly: false,
    stickySidebars: true,
    smallSidebars: false,
    hideTrends: false,
    trendsCount: false,
    trendsCountValue: "10",
    leftTrends: true,
    trendRanking: false,
    trendRankingCount: "10",
    leftTrendRanking: true,
    sidebarOrder: "",

    // profile
    legacyProfile: false,
    squareAvatars: false,
    profileMediaRedirect: false,

    // global look
    widerMain: false,
    widerMainWidth: "800",
    hideFollowSuggestions: false,
    hideFollowSuggestionsTimelineSel: 7,
    hideFollowSuggestionsSidebarSel: 3,
    hideFollowSuggestionsProfileSel: 1,
    hideRelevantPeople: false,
    hideRelevantPeopleSel: 3,
    font: "classic" as Font,
    fontOverrideValue: "Arial",
    fontStroke: false,
    fontStrokeValue: "0.3",
    colorOverride: false,
    colorOverrideValue: "85, 102, 68",
    hideAds: false,
    hideGrokChatButtons: false,
    rosettaIcons: false,
    favoriteLikes: false,
    birdIcon: true,

    // other
    updateNotifications: true,
    expandTcoShortlinks: true,
}

type SettingsType = typeof INITIAL_SETTINGS
export type SettingsKey = keyof SettingsType


/**
 * Settings helper class.
 */
export class Settings {
    private static listeners: ((key: SettingsKey) => void)[] = []

    /**
     * Registers a callback that runs after a setting was changed on this page.
     * @param listener the callback
     */
    static onChange(listener: (key: SettingsKey) => void): void {
        Settings.listeners.push(listener)
    }

    private static get data(): SettingsType {
        let value = { ...INITIAL_SETTINGS }
        // Unknown keys are kept, so that a tab still running an older or newer version
        // does not drop the settings it does not know when it saves. They are not put in the DOM.
        const saved = GM_getValue(GM_KEYS.SETTINGS, {}) as Record<string, unknown>
        Object.assign(value, saved)
        // "fontOverride" was the setting for a custom font before there were more choices
        if (!saved.font && saved.fontOverride)
            value.font = "custom"
        // a choice of another version
        if (!FONTS.includes(value.font))
            value.font = INITIAL_SETTINGS.font
        return new Proxy(value, {
            set(target: SettingsType, prop, value): boolean {
                target[prop] = value
                GM_setValue(GM_KEYS.SETTINGS, target)
                return true
            }
        })
    }

    /**
     * Sets all currently active settings in the DOM.
     */
    static setAllInDom(): void {
        const data = Settings.data
        let key: SettingsKey
        for (key of Object.keys(INITIAL_SETTINGS) as SettingsKey[]) {
            Settings.setInDom(key, data[key])
        }
    }


    /**
     * Sets a settings value by key
     * @param key the key of the setting
     * @param value the new value
     */
    static set<K extends SettingsKey, V extends SettingsType[K]>(key: K, value: V): void {
        // set in DOM
        Settings.setInDom(key, value)

        // internal
        Settings.data[key] = value

        // @option colorOverride
        if (key == "colorOverride" || key == "colorOverrideValue") {
            if (Settings.get("colorOverride")) {
                document.documentElement.style.setProperty("--color-raw-accent-override", Settings.get("colorOverrideValue"))
            } else {
                document.documentElement.style.removeProperty("--color-raw-accent-override")
            }
        }

        Settings.listeners.forEach(l => l(key))
    }

    /**
     * Sets a settings value in the DOM by
     * adding a new class to the body element.
     * @param key the key of the settings
     * @param value the new value
     */
    private static setInDom<K extends SettingsKey, V extends SettingsType[K]>(key: K, value: V): void {
        const className = Settings.getClassName(key, value)

        // a number setting has its value in the class name: drop the class of the previous value
        if (typeof value === "number") {
            const prefix = Settings.getClassName(key, false as V) + "-"
            Array.from(document.body.classList)
                .filter(c => c.startsWith(prefix) && c != className)
                .forEach(c => document.body.classList.remove(c))
        }

        if (value) document.body.classList.add(className)
        else document.body.classList.remove(className)
    }


    /**
     * Gets a single value
     * @param key the key of the setting
     * @returns the current value
     */
    static get<K extends SettingsKey>(key: K): SettingsType[K] {
        return Settings.data[key]
    }


    /**
     * Toggles a boolean settings value.
     * @param key the key of the setting
     */
    static toggle(key: SettingsKey): void {
        if (typeof Settings.data[key] == "boolean") {
            Settings.set(key, !Settings.get(key))
        }
    }


    /**
     * XORs a numeric settings value with a given number.
     * @param key the key of the setting
     * @param value the value to XOR with
     */
    static xor(key: SettingsKey, value: number): void {
        let current = Settings.get(key)
        if (typeof current == "number") {
            Settings.set(key, current ^ value)
        }
    }


    /**
     * Gets a valid className string from a setting.
     * @param key the key of the setting
     * @param value the value of the setting. Only important for numeric settings
     * @returns a className string
     */
    private static getClassName<K extends SettingsKey, V extends SettingsType[K]>(key: K, value: V): string {
        return `gt2-opt-${key.camelCaseToKebabCase()}${typeof value === "number" ? `-${value}` : ""}`
    }
}
