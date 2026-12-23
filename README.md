# Quick Quote

Quote part of a Pi Roam chat message without copying and pasting. Select text in a user or assistant message, then click **Quote** to insert a native quote chip into your draft. Your message stays unsent until you send it.

## Installation

**Upgrading from an earlier version?** The plugin ID is now `quickquote.selection`. Disable the previous version before installing this one to avoid duplicate Quote buttons.

In Pi Roam, open **Plugins → Add plugin** and paste this URL:

```text
https://github.com/StevenWong12/pi-roam-quick-quote.git@v0.4.0
```

Choose **Look up**, review the plugin, then select **Install**.

To install from a local folder instead, download the source archive from [Releases](https://github.com/StevenWong12/pi-roam-quick-quote/releases) and extract it on the machine running Pi Roam. Use the absolute path to the folder containing `plugin.json` instead of the URL. Keep that folder in place after installation.

## Usage

1. In a Coding session, select text within a single message.
2. Click **Quote** to add the selection to your draft, or press **Esc** to dismiss the button.
3. Repeat to add more quotes, then write and send your reply.

Quick Quote captures plain text, not the original Markdown formatting. Selections spanning multiple messages are ignored. To disable the plugin, turn off **Quick Quote** in **Plugins**.

## Compatibility

Quick Quote uses the `pi.transcript` composer extension point. The native quote chip format is an internal implementation detail, not part of the public `insert` type. After upgrading Pi Roam, check that quotes still appear correctly in drafts and sent messages.

## Development

Use Node.js 26.15.1 or later. From the repository root, run:

```sh
npm install --ignore-scripts
npm run check
```

The checks cover TypeScript, Biome, Pi Roam plugin validation, and unit tests for quote construction and popup placement. To run only the unit tests, use `npm test`. To verify the interface, install the folder locally and try quoting two selections into a draft that already contains text.

Releases are distributed through [GitHub](https://github.com/StevenWong12/pi-roam-quick-quote/releases), not npm. See the [changelog](CHANGELOG.md) for release notes.

## License

[MIT](LICENSE)
