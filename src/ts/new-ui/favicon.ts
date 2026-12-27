import { Logger } from "../util/logger"
import { Settings } from "../util/settings"
import { keepAlive } from "./keep-alive"
import BirdSvg from "@icon/vendor/twitter-bird.svg"


const _logger = new Logger("new-ui", "favicon")


/**
 * Replaces the X favicon with the Twitter bird.
 * @option birdIcon
 */
export function initializeNewUiFavicon(): void {
    const svg = BirdSvg
        .replace(/\s+class="[^"]*"/, "")
        .replace("<svg", `<svg fill="#1da1f2"`)
    const link = document.createElement("link")
    link.rel = "icon"
    link.type = "image/svg+xml"
    link.className = "gt2-favicon"
    link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`

    // browsers don't agree on which icon they use: Chrome the last link, Firefox the one that was
    // added or changed last. So X's link must not be an icon at all, or it wins in Firefox
    // whenever the app changes it (e.g. for new notifications).
    const update = () => {
        const head = document.head
        if (!head)
            return
        if (!Settings.get("birdIcon")) {
            if (link.isConnected) {
                link.remove()
                head.querySelectorAll<HTMLLinkElement>("link[data-gt2-original-rel]").forEach(e => {
                    e.rel = e.dataset.gt2OriginalRel
                    delete e.dataset.gt2OriginalRel
                    // Firefox only notices changes of the address
                    e.href = e.href
                })
                _logger.debug("restored the favicon")
            }
            return
        }
        const icons = Array.from(head.querySelectorAll<HTMLLinkElement>("link[rel~=icon]")).filter(e => e != link)
        for (const icon of icons) {
            icon.dataset.gt2OriginalRel = icon.rel
            icon.rel = "gt2-original-icon"
        }
        if (icons.length > 0 || !link.isConnected) {
            // also when it is there already, because Firefox may have loaded X's icon meanwhile
            head.append(link)
            _logger.debug("set favicon to the twitter bird")
        }
    }
    keepAlive(update)

    // the app may also turn its link into an icon again
    new MutationObserver(update).observe(document, { subtree: true, attributes: true, attributeFilter: ["rel"] })
}
