# Changelog

本项目基于 [JobFill](https://github.com/zhuanglaihong/JobFill) 二次开发，保留原作者信息与 MIT 许可证。

## [3.1.0] - 2026-12-18（国际化第一阶段）

### Added
- 英文界面 i18n：popup 与资料管理页静态文案中英双语（`src/i18n/i18n.js`），默认跟随浏览器语言，页眉 EN/中文 按钮可手动切换并记住选择；manifest 接入 `_locales`（en / zh_CN），扩展名称与描述随浏览器语言显示。
- 英文字段语义匹配：字段词典新增英文同义词与新字段（first/middle/last name、LinkedIn、GitHub、个人网站、city/state/country、field of study、graduation date、statement of purpose 等），栏目词典新增英文栏目名（Education、Work Experience、Awards and Honors、Publications…），可填写英文大学/奖学金/求职申请表。
- 英文示例资料 `samples/sample-resume-en.json` 与完整英文说明 `README.en.md`，中文 README 顶部加语言切换链接。

### Notes
- 不改变现有中文保研填表行为；本地优先、永不自动提交的安全边界不变。动态状态文案（popup/options 脚本内字符串）与悬浮面板的英文覆盖留待下一阶段。

## [3.0.4] - Unreleased（维护版草稿，待发布确认）

### Changed
- README：顶部新增英文简介与 License/Release/Stars 徽章，方便新用户快速了解项目定位（本地优先、隐私、永不自动提交）。
- README：移除已过期（2026-09-18）的微信群二维码，改为 GitHub Issues 反馈入口，并说明提 Issue 时如何附脱敏诊断。
- README：新增「适用场景」与 FAQ 段落。

### Fixed
- 文档中过期信息清理（微信群二维码有效期已过）。

### Notes
- 本版本为文档维护版，无功能代码变更，无新依赖。
- manifest.json 与 package.json 版本同步为 3.0.4（发布时一并修改；当前均为 3.0.3）。

## [3.0.3] - 2026-09-11

- 初始公开版本：统一 Resume JSON、栏目扫描与语义匹配填表、本地材料库与文件上传匹配、Shadow DOM 悬浮面板、可选自动暂存、最终提交全局拦截。
- 界面截图与 Release 下载包（Liberation-v3.0.3.zip）。
