# 等待时的单词卡（Wait words card）

一个独立的 DSH bundle：Agent 开始运行 5 秒后，在 Web GUI 右下角弹出拼写卡片；会话结束后自动收起。卡片内容**运行时从 Host 接口实时获取**，不写死在代码里；支持 `单词` / `口语` 两种模式和语言切换（中文 / 双语 / English）。默认词源是随包附带的 JSON 文件，可改成远程 URL 或本地文件，不依赖 VibeGap 桌面端。

## 安装

在 DSH 的 **插件 → 添加插件** 中选择本地目录 `plugins/wait-words`，或用 `plugin_manager install_bundle` 指向该目录的绝对路径。安装后**刷新页面**（带 `dsh.client` 的插件需要页面重新加载才能拿到新的 `__DSH_BOOT__` 注入清单）。

## 使用

| 操作 | 说明 |
| --- | --- |
| 自动弹出 | 有根会话进入运行态 5 秒后弹出；会话结束约 1.5 秒后收起 |
| `Ctrl+Alt+V` | 手动呼出或隐藏（用 `event.code === "KeyV"` 判断，macOS 的 Option+V 可用） |
| 模式按钮 `单词` / `口语` | 切换单词词库和常用口语表达，两种模式各自记住进度 |
| `↻` 按钮 | 强制刷新词源（跳过 Host 缓存），改完词库文件点一下就生效 |
| 语言按钮 `中` / `双语` / `EN` | 循环切换：中文界面+中文释义 → 中文界面+中英双语释义 → 英文界面+英文释义 |
| 点击卡片后输入 | 字母逐个点亮，拼错从首字母重来，拼完自动进入下一词；口语模式里的空格自动跳过，不必手敲 |
| `Backspace` / `Delete` | 退掉最后一个已点亮的字母 |
| `Enter` | 清空本次拼写，从首字母重来 |
| `Tab` | 显示/隐藏答案 |
| `Esc` / `×` | 隐藏，且本次运行不再自动弹出 |

模式、语言与两套词库游标存在浏览器 `localStorage` 的 `dsh-wait-words.prefs`（会自动迁移旧版 `dsh-wait-words.progress` 的游标）；无痕模式或浏览器拒绝持久化时卡片仍可用，但刷新后进度可能重置。

## 配置与取舍

- 弹出延迟 `POPUP_DELAY_MS`（默认 5000）、收起延迟 `HIDE_LINGER_MS` 在 [client.js](<client.js>) 顶部，直接改即可；改完 `client.js` 由 Client HMR 生效。
- Host 半 [index.js](<index.js>) 的 `Config` 提供 `sourceUrl`、`sourcePath`、`refreshSec` 三个配置项，可在插件管理页生成表单修改；若该 schema 包未解析到，也可在 `cordis.patch.yml` 给 `wait-words` 行写 `config`。
- 卡片文案同时注册到宿主 locale（`waitWords` 命名空间），但按钮切换的是卡片自己的 `zh`/`en` 字典，独立于 DSH 设置里的语言选择。
- 文案通过 `ctx.locale.register("waitWords", { zh, en })` 注册到宿主 locale，主题色用 `--dsw-alias-*` token（带降级色值），没有内联字面色。
- 使用 `shell.overlay` slot 和 `props.useSessions` 读取会话运行态；若宿主不提供 `useSessions`，自动弹出不工作，但 `Ctrl+Alt+V` 手动呼出仍可用。
- 不做发音、不做间隔重复；接口走 `connection.admit` 的 API 围栏，Host 侧有 `refreshSec` 秒缓存，`↻` 等价于 `?force=1`。

## 实时词源

Client 在挂载时请求 `GET /dsh-wait-words/api/words`（兼容 `/api/dsh-wait-words/words`），Host 按以下优先级**运行时**解析，返回 `{ words, phrases, source }`：

| 优先级 | 来源 | 说明 |
| --- | --- | --- |
| 1 | `Config.sourceUrl` | 远程 JSON（如自建词库接口、qwerty-learner 的 `CET6_T.json`），8 秒超时 |
| 2 | `Config.sourcePath` | 绝对路径指向的本地 JSON |
| 3 | `$DSH_HOME/wait-words.json` | 默认 `~/.dsh/wait-words.json`，存在即用 |
| 4 | `data/words.json` + `data/phrases.json` | 随包附带的默认词库，运行时读文件，改完点 `↻` 生效 |

JSON 形状（也接受裸数组作为 words，或 qwerty-learner 的 `{name, trans:[...]}`）：

```json
{
  "words": [{ "word": "abandon", "zh": "v. 放弃", "en": "to give up completely" }],
  "phrases": [{ "word": "What's up", "zh": "最近怎么样", "en": "casual greeting" }]
}
```

每条也支持数组形式 `["word", "中文", "English"]`。`refreshSec` 默认 60 秒内复用缓存，`↻` 强制重取；任何来源失败时卡片显示明确错误与配置提示，不再回退到代码内词表。

## 词库来源

默认 `data/` 里的 90 个 CET 常见学术词与 40 条日常口语表达（含中文释义、英文简释）是写插件时手工整理的，没有从 qwerty-learner 或任何第三方词库复制，因此不涉及上游 GPL-3.0 许可、也不需要联网。改成 `sourceUrl` 指向第三方词库时，该词库的许可与使用条款由该词库负责。词条属通用英语词汇与日常表达，不做正确性担保。

## 兼容

`engines.dsh` 声明 `^0.3.0-rc.3`（本机运行版本 0.3.0-rc.3）。

