# Quick Quote · 划词引用

A Pi Roam plugin that adds a floating **Quote** button when you select text in a chat message. Click to insert a native quote chip in the current draft. Nothing is sent until you send the message.

在 Pi Roam 的对话中选中一条消息里的文字，点击浮动的 **引用** 按钮，将选区插入当前草稿。可以连续引用，也可以按 Esc 关闭按钮。无需剪贴板、截屏或 macOS 自动化权限。

## Install / 安装

1. Download the source archive from [Releases](https://github.com/StevenWong12/pi-roam-quick-quote/releases) and extract it on the machine running Pi Roam.
2. In Pi Roam, open **Plugins → Add plugin**, paste the absolute path to the folder containing `plugin.json`, then choose **Look up → Install**. Keep the folder in place.
3. Select text within one user or assistant message in a Coding session. Click **Quote**, then type your reply. To disable, switch off Quick Quote in Plugins.

下载并解压源码，在运行 Pi Roam 的机器上打开 **Plugins → Add plugin**，输入包含 `plugin.json` 的目录绝对路径，查找并安装。安装后请保留该目录。已有本地版本时不用重复安装。

## Compatibility

- Follows Pi Roam's interface language: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Español and Français.
- Quotes selected plain text, not original Markdown formatting. Selections spanning messages are intentionally ignored.
- Uses `pi.transcript`'s composer extension point. The native quote chip shape is an internal runtime detail, not part of the public insert type. Recheck insertion and sending after Pi Roam upgrades.
- No separate server facet, network requests or external runtime dependencies.

## Tests

Node.js 22.18+ or 24+: `node --experimental-strip-types --test test/quote.test.mjs`. These cover quote construction and popup placement, not the live Pi Roam UI.
