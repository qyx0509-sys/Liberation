# Security / 安全说明

## Design / 设计边界

Liberation is **local-first**: there is no server, no account and no
telemetry. Your Resume JSON and documents stay in your browser's local
storage (`chrome.storage.local` / IndexedDB), and local mode makes no
external API calls. The extension never auto-submits a form — final
submission is always done by you, by hand.

「解放」是**本地优先**扩展：没有服务器、没有账号、没有统计遥测。Resume JSON
与材料只保存在浏览器本地存储中，本地模式不调用任何外部 API。扩展永不自动
提交表单，最终提交始终由你本人完成。

See `docs/PRIVACY.md` for the full privacy and permissions description.
完整的隐私与权限说明见 `docs/PRIVACY.md`。

## Reporting a vulnerability / 报告漏洞

Please report security issues through
[GitHub Issues](https://github.com/qyx0509-sys/Liberation/issues) — or, for
anything sensitive, use GitHub's private vulnerability reporting on this
repository if available.

请通过 GitHub Issues 报告安全问题；敏感问题请优先使用本仓库的私密漏洞报告
（private vulnerability reporting，如已开启）。

**Never include personal data in a report**: no real ID numbers, phone
numbers, emails, addresses, resume text, documents, API keys or tokens.
Redact any diagnosis JSON or screenshot before attaching it.

**报告中切勿包含个人信息**：不要贴真实身份证号、手机号、邮箱、住址、简历
原文、材料文件、API Key 或 token；诊断 JSON 与截图请先脱敏再上传。
