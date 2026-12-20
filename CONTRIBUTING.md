# Contributing / 参与贡献

Thanks for helping improve Liberation! 感谢你一起改进「解放」。

## Ground rules / 基本原则

- **Local-first, never auto-submit.** The extension must never click final
  submit/next/confirm buttons, never upload profile data, and never add
  telemetry or external API calls in local mode.
  本地优先、永不自动提交：不得点击提交/下一步/确认按钮，不得上传资料，
  本地模式不得加统计或外部 API 调用。
- **No real personal data** in code, tests, fixtures or issues — fictional
  samples only. 代码、测试、示例与 issue 中禁止出现真实个人信息，只用虚构数据。
- Keep the JobFill attribution and MIT license intact.
  保留 JobFill 来源署名与 MIT 许可证。

## Develop / 本地开发

Requirements: Node.js ≥ 22. No dependencies to install.

```bash
npm run test:unit    # unit tests / 单元测试
npm run test:matrix  # matrix tests / 矩阵测试
npm test             # full suite incl. e2e / 完整测试（含 e2e）
npm run build        # build the extension into dist/ / 构建到 dist/
```

Load `dist/` (or the repo root) as an unpacked extension in Chrome/Edge
developer mode to try your change.
在 Chrome/Edge 开发者模式下加载 `dist/`（或仓库根目录）即可试用改动。

CI runs the unit and matrix suites on every push and pull request; the e2e
suites need a real browser harness and run locally, so please run the full
`npm test` before opening a PR.
CI 会在每次 push / PR 时跑单元与矩阵测试；e2e 需要真实浏览器环境、只在本地跑，
提 PR 前请先跑完整 `npm test`。

## Pull requests / 提交 PR

- One topic per PR; describe what changed and how you tested it.
  一个 PR 一个主题，说明改动与测试方式。
- New field/section semantics need matching tests.
  新增字段/栏目语义匹配请补对应测试。
- Site adaptations: prefer generic semantics over site-specific hacks;
  see `docs/ADAPTERS.md`. 网站适配优先通用语义，见 `docs/ADAPTERS.md`。
