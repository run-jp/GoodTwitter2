# GoodTwitter2 (run-jp's version)

[日本語](README.ja.md)

GoodTwitter2 is a userscript that makes x.com (formerly Twitter) look more like the old Twitter. This is an unofficial version with fixes for the current x.com.

The original project is [Bl4Cc4t/GoodTwitter2](https://github.com/Bl4Cc4t/GoodTwitter2). Its v1.0.0-beta.6 is broken in many places because x.com has changed. This repository offers a stopgap until the fixes are merged into the original project.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/get-it/) in your browser.
2. Open [goodtwitter2.user.js](https://github.com/run-jp/GoodTwitter2/releases/latest/download/goodtwitter2.user.js) and confirm the installation.

- If the original GoodTwitter2 is already installed, this build replaces it.
- Updates will come from the [releases](https://github.com/run-jp/GoodTwitter2/releases) of this repository.
- If it doesn't run with Tampermonkey in Chrome, check that Chrome allows userscripts to run ([Tampermonkey FAQ](https://www.tampermonkey.net/faq.php?q=Q209)).

It is tested with Tampermonkey in Firefox and Chrome. It is not tested with Violentmonkey.

## Old UI and new UI

x.com currently has two versions of its web UI, the `old UI` and the `new UI`. Which one you get depends on your account. See [The current x.com web UI](https://github.com/run-jp/GoodTwitter2/blob/typescript-port-fixes/doc/x-web-ui-note.md).

This version supports both. The footer in the sidebar shows `(old UI)` or `(new UI)`, so you can tell which one you have.

On December 31, 2026, all accounts used for testing were switched back to the old UI, so changes made since then are not fully tested on the new UI.

## Features

- A layout close to the old Twitter, with the navbar at the top and your profile in the left sidebar
- The Twitter bird icon
- The old layout for profile pages (turn it on in the settings)

### Main settings added in this version

You can find them under "GoodTwitter2" in the settings of x.com.

| Section | What you can do |
|---|---|
| Fonts / colors | Choose the display font, make the text bolder |
| Icons / buttons | Hide the Grok icon of tweets, hide the Grok and chat buttons |
| Images / links | Highlight external link images |
| Panel width | Make the center panel wider |
| Sidebars | Move everything from the right sidebar to the left, change the order of the boxes (*) |
| Trends | Change the number of recommended trends (*), show a trend ranking (*) |
| Suggestions by x.com / ads | Hide relevant people, hide ads |
| Notifications | Always show the "All" tab when opening the notifications |

(*) Not supported on the new UI yet.

Almost all settings of the original version are still there. Settings for features that x.com has removed were deleted.

## If something doesn't work

Please open an [issue](https://github.com/run-jp/GoodTwitter2/issues), in English or Japanese. It helps if you include:

- whether you have the `old UI` or the `new UI`
- the version of GoodTwitter2 (shown at the top of its settings page)
- the name and version of your browser and userscript manager

Please don't report problems with this version to the original project.

## Changes and source code

- Changes: [releases](https://github.com/run-jp/GoodTwitter2/releases)
- Source code: branch [typescript-port-fixes](https://github.com/run-jp/GoodTwitter2/tree/typescript-port-fixes) (the original `typescript-port` branch plus the fixes)
- Pull requests to the original project: [#609](https://github.com/Bl4Cc4t/GoodTwitter2/pull/609) (old UI), [#610](https://github.com/Bl4Cc4t/GoodTwitter2/pull/610) (new UI)
- README of the original project: [readme.md](https://github.com/run-jp/GoodTwitter2/blob/typescript-port-fixes/readme.md) (translators, libraries etc.)

## Note

GoodTwitter2 was created by [Bl4Cc4t](https://github.com/Bl4Cc4t). The analysis and the code of this version were written with an AI coding assistant (Claude).
