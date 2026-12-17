# 等待时的单词卡（Wait words card）

一个独立的 DSH 客户端 bundle：Agent 开始运行 5 秒后，在 Web GUI 右下角弹出拼写单词卡；会话结束后自动收起。词库内置在 `client.js` 里，**完全离线**，不请求任何外部地址，也不依赖 VibeGap 桌面端。

## 安装

在 DSH 的 **插件 → 添加插件** 中选择本地目录 `plugins/wait-words`，或用 `plugin_manager install_bundle` 指向该目录的绝对路径。安装后**刷新页面**（带 `dsh.client` 的插件需要页面重新加载才能拿到新的 `__DSH_BOOT__` 注入清单）。

## 使用

| 操作 | 说明 |
| --- | --- |
| 自动弹出 | 有根会话进入运行态 5 秒后弹出；会话结束约 1.5 秒后收起 |
| `Ctrl+Alt+V` | 手动呼出或隐藏（用 `event.code === "KeyV"` 判断，macOS 的 Option+V 可用） |
| 点击卡片后输入 | 字母逐个点亮，拼错从首字母重来，拼完自动进入下一词 |
| `Backspace` / `Delete` | 退掉最后一个已点亮的字母 |
| `Enter` | 清空本次拼写，从首字母重来 |
| `Tab` | 显示/隐藏答案 |
| `Esc` / `×` | 隐藏，且本次运行不再自动弹出 |

进度（词库游标）存在浏览器 `localStorage` 的 `dsh-wait-words.progress`；无痕模式或浏览器拒绝持久化时卡片仍可用，但刷新后进度可能重置。

## 配置与取舍

- 弹出延迟 `POPUP_DELAY_MS`（默认 5000）、收起延迟 `HIDE_LINGER_MS`、词库 `WORDS` 都在 [client.js](<client.js>) 顶部，直接改即可；改完 `client.js` 由 Client HMR 生效。
- 文案通过 `ctx.locale.register("waitWords", { zh, en })` 注册到宿主 locale，主题色用 `--dsw-alias-*` token（带降级色值），没有内联字面色。
- 使用 `shell.overlay` slot 和 `props.useSessions` 读取会话运行态；若宿主不提供 `useSessions`，自动弹出不工作，但 `Ctrl+Alt+V` 手动呼出仍可用。
- 第一版不做发音、不做间隔重复、不做词库导入，也不提供 Host 侧配置项。

## 兼容

`engines.dsh` 声明 `^0.3.0-rc.3`（本机运行版本 0.3.0-rc.3）。

