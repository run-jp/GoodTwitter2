import { Logger } from "../util/logger"
import { keepAlive } from "./keep-alive"


const _logger = new Logger("new-ui", "messages")

// the chat app renders into a shadow root, so the page stylesheet does not reach it.
// it sizes itself with the viewport height, which does not leave room for the navbar.
const SHADOW_CSS = `
.h-dvh, .h-screen, .h-svh { height: 100% !important; }
.min-h-dvh, .min-h-screen, .min-h-svh { min-height: 100% !important; }
.max-h-dvh, .max-h-screen, .max-h-svh { max-height: 100% !important; }
[class*="h-[calc(100dvh"] { height: calc(100% - var(--dm-bottom-inset, 0px)) !important; }
@media (min-width: 768px) {
    .md\\:h-dvh, .md\\:h-screen { height: 100% !important; }
}`


/**
 * Fits the chat (DM) app below the navbar.
 */
export function initializeNewUiMessages(): void {
    keepAlive(() => {
        if (document.documentElement.dataset.gt2Page != "messages")
            return

        document.querySelectorAll<HTMLElement>("[data-app-frame] main div[class*='h-(--x-page-height)']").forEach(host => {
            const root = host.shadowRoot
            if (!root || root.querySelector("style.gt2-shadow-style"))
                return
            const style = document.createElement("style")
            style.className = "gt2-shadow-style"
            style.textContent = SHADOW_CSS
            root.append(style)
            _logger.debug("added style to the chat app")
        })
    })
}
