# DSH 插件收纳仓库

我自己写的 [DeepSeek Harness（DSH）](https://github.com/deepseek-ai/deepseek-harness) 插件收纳仓库。仓库名 `dsh-tcloud-dashboard` 只是历史名称，**不代表 tcloud-dashboard 是这个仓库的主体**：仓库本身只做收纳，根目录不放插件代码。

每个 `plugins/<name>/` 都是一个**独立的本地 bundle**：目录自带 `package.json`（声明 `dsh.bundle.patch`）、`cordis.patch.yml` 与运行文件，彼此完全并列、互不依赖，可以单独安装、单独启用或停用。

## 结构

```text
dsh-tcloud-dashboard/          ← 收纳容器（不是某个插件）
├── README.md                  ← 插件清单与新增约定
└── plugins/
    ├── tcloud-dashboard/      ← 插件 A：转发节点监控
    └── wait-words/            ← 插件 B：等待时的单词卡
```

`wait-words` 与 `tcloud-dashboard` 是并列关系，不是被包含、也不是对方的扩展。

## 插件

| 目录 | 名称 | 作用 | 安装目录 |
| --- | --- | --- | --- |
| [plugins/tcloud-dashboard](<plugins/tcloud-dashboard>) | `@local/dsh-tcloud-dashboard` | 转发节点监控：24 小时线路健康时间线、巡检、速率、告警与日志 | `plugins/tcloud-dashboard` |
| [plugins/wait-words](<plugins/wait-words>) | `@local/dsh-wait-words` | Agent 运行时右下角弹出离线拼写单词卡，等回复的间隙背单词 | `plugins/wait-words` |

## 安装某个插件

在 DSH 的 **插件 → 添加插件** 中选择上表对应的目录（绝对路径），或用 `plugin_manager install_bundle` 指向该目录。安装后如果插件带 `dsh.client`，刷新一次页面以加载新的客户端模块图。各插件自己的 README 有首次配置和验收说明，例如 tcloud-dashboard 需要 `TCLOUD_DASH_URL` / `TCLOUD_DASH_PASS`。

## 再加一个新插件

1. 新建 `plugins/<name>/`，复制一个最接近的现有插件目录作为骨架。
2. 改 `package.json` 的 `name`（用 `@local/` 前缀）、`description`、`exports`、`files`、`engines.dsh`；`cordis.patch.yml` 的 `- insert:` 行用唯一 `id` 和包名。
3. Host 半 `index.js` 导出 `apply(ctx, config)`；Client 半 `client.js` 用 `window.__ModuleLoader__.load({ id: <包名>, factory })`，通过 `ctx.slots.inject/register` 挂载组件，样式跟随宿主 token、文案走 Client locale。
4. `locale/en.json` 与 `locale/zh.json` 写 `meta.title` / `meta.description`，配一个 36×36 的自绘 `icon.svg`；README 写安装、使用与已知限制。
5. 回来在上表登记一行，并让新插件与现有插件保持同级并列（「一个目录 = 一个独立 bundle」）。

## 约定

- 仓库根目录不再放插件代码；调研、设计与长文档放在对应插件目录或 `docs/`。
- 插件无第三方运行时依赖、无构建步骤；纯 JavaScript + React（宿主提供）。
- 不把机器地址、密码或密钥写进代码，凭据走 DSH 凭据库 / 环境变量。
- 样式跟随宿主 `--dsw-alias-*` token，文案走 Client locale。
