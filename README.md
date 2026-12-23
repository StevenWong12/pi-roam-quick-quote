# Quick Quote

Quote part of a Pi Roam chat message without copying and pasting. Select text in a user or assistant message, then click **Quote** to insert a native quote chip into your draft. Your message stays unsent until you send it.

## Installation

**Upgrading from v0.2.0?** The plugin ID changed in v0.3.0. Disable the previous version before installing this one to avoid duplicate Quote buttons.

In Pi Roam, open **Plugins → Add plugin** and paste this URL:

```text
https://github.com/StevenWong12/pi-roam-quick-quote.git@v0.3.0
```

Choose **Look up**, review the plugin, then select **Install**.

To install from a local folder instead, download the source archive from [Releases](https://github.com/StevenWong12/pi-roam-quick-quote/releases) and extract it on the machine running Pi Roam. Use the absolute path to the folder containing `plugin.json` instead of the URL. Keep that folder in place after installation.

## Usage

1. In a Coding session, select text within a single message.
2. Click **Quote** to add the selection to your draft, or press **Esc** to dismiss the button.
3. Repeat to add more quotes, then write and send your reply.

Quick Quote captures plain text, not the original Markdown formatting. Selections spanning multiple messages are ignored. To disable the plugin, turn off **Quick Quote** in **Plugins**.

## Language and privacy

The button and tooltip follow Pi Roam's interface language. Supported languages are English, Simplified Chinese, Traditional Chinese, Japanese, Korean, German, Spanish, and French.

The plugin runs in the Pi Roam interface. It makes no network requests of its own and requires no clipboard access, screen recording, or macOS automation permissions.

## Compatibility

Quick Quote uses the `pi.transcript` composer extension point. The native quote chip format is an internal implementation detail, not part of the public `insert` type. After upgrading Pi Roam, check that quotes still appear correctly in drafts and sent messages.

## Tests

Run the tests with Node.js 22.18+ or 24+:

```sh
node --experimental-strip-types --test test/quote.test.mjs
```

The tests cover quote construction and popup placement, not the live Pi Roam interface.
