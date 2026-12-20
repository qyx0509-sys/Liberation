# Liberation （解放）

[![License: MIT](https://img.shields.io/github/license/qyx0509-sys/Liberation)](LICENSE)
[![Latest Release](https://img.shields.io/github/v/release/qyx0509-sys/Liberation)](https://github.com/qyx0509-sys/Liberation/releases)
[![CI](https://github.com/qyx0509-sys/Liberation/actions/workflows/ci.yml/badge.svg)](https://github.com/qyx0509-sys/Liberation/actions/workflows/ci.yml)
[![GitHub Stars](https://img.shields.io/github/stars/qyx0509-sys/Liberation?style=social)](https://github.com/qyx0509-sys/Liberation/stargazers)

[中文说明](README.md) · English

**Liberation** is a local-first Chrome/Edge extension that semi-automatically
fills application forms — university admissions, scholarships, summer schools
and job applications worldwide — from a single Resume JSON stored on your own
device. It was originally built for Chinese university postgraduate
recommendation （保研）, summer-camp （夏令营） and pre-admission （预推免） systems,
and since v3.1.0 it also understands English forms: English section headings
(Education, Work Experience, Awards and Honors…), English field labels
(First Name, Last Name, Email, Phone, University, Major / Field of Study, GPA,
Graduation Date, LinkedIn, GitHub…) and an English UI.

It scans the form's sections and real DOM, matches plain fields, dropdowns,
dates, repeated entries (education, awards, research, internships…) and local
document uploads by semantics, leaves anything uncertain for you to confirm,
and **never auto-submits** — final submission is always done by you, by hand.

No account, no telemetry, no external API calls in local mode: your personal
data and documents never leave your browser.

## Interface

![Profile workspace](docs/images/profile-workspace.png)

![Floating assistant](docs/images/floating-assistant.png)

The popup and profile-manager UI follow your browser language (Chinese /
English) and can be switched manually with the EN/中文 button in the header.

## What it does

- Scans the page navigation to build a queue of sections (personal
  information, education, awards, research, projects, publications…);
- "Check and start filling" processes the queue section by section, or fill
  only the current page;
- Matches `input`, `textarea`, `select`, radio/checkbox, date and common
  custom controls in Chinese and English;
- Detects repeated form groups for education, awards, research, projects and
  publications, clicking safe "Add" buttons when needed;
- Writes through native setters and event chains so plain HTML, React/Vue and
  common component state stay in sync, then reads values back to verify;
- Local document library: drop in PDF/JPG/PNG/DOCX files, tag them, and bind
  them to Resume JSON paths for high-confidence uploads;
- In-page floating panel (Shadow DOM) with pause / resume / stop / skip /
  retry / diagnostics;
- Optional auto-click of clearly-labelled "Save draft" buttons — final
  submission is permanently blocked and cannot be enabled.

## Safety boundaries

Liberation only assists **you** filling in **your own** applications:

1. You log in and open the application system yourself.
2. The script is injected into the current tab only when you click the
   extension.
3. Before each task you confirm sections, documents and save policy in a
   preview.
4. Only high-confidence matches are filled; conflicts, low scores and
   ambiguous attachments wait for you.
5. You review every page and submit yourself.

The extension never logs in for you, never stores website passwords, never
reads cookies/sessions/tokens, never bypasses captchas, never touches
background tabs, never deletes page records, and never clicks "Next", "Final
submit", "Submit application" or similar dangerous actions.

In local mode it calls no external API and sends no Resume JSON, document
contents, field values or page HTML anywhere. There is no analytics or
telemetry. See [docs/PRIVACY.md](docs/PRIVACY.md) (Chinese) for details.

## Install

Download the latest zip from
[Releases](https://github.com/qyx0509-sys/Liberation/releases), unzip it, and
load the folder containing `manifest.json`. Note: GitHub's **Code → Download
ZIP** is the source tree and needs a build first (below).

### Chrome

1. Open `chrome://extensions`.
2. Enable "Developer mode".
3. Click "Load unpacked".
4. Select the unzipped folder (or the built `dist`).
5. Pin Liberation from the toolbar puzzle menu.

### Edge

1. Open `edge://extensions`.
2. Enable "Developer mode".
3. Click "Load unpacked".
4. Select the unzipped folder (or `dist`).
5. Pin Liberation from the extensions menu.

### Build from source

```bash
npm run build   # outputs dist/
npm run test:unit
```

## First use: prepare your Resume JSON

1. Click the extension icon, then "Manage profile".
2. Edit fields in the workspace, or drag in a complete JSON file.
3. Start from the sample — [`samples/sample-resume-en.json`](samples/sample-resume-en.json)
   for English profiles, [`samples/sample-unified-resume.json`](samples/sample-unified-resume.json)
   for Chinese ones — and replace the fictional values with your own.
4. Check array lengths and required fields, then save.
5. Open an application page, click "Check and start filling", and confirm the
   preview in the floating panel before anything is written.

Sample `files`/`attachments` are empty because document-library file IDs are
generated locally when you import files; they cannot be pre-written. To test
uploads, open "Documents" from the popup, drop in a non-sensitive test file,
tag it, and bind it to a Resume path such as `files.transcript`.

Never commit real ID numbers, phone numbers, emails, addresses or documents
to a public repository. Samples contain fictional placeholders only.

## Feedback

Please use [GitHub Issues](https://github.com/qyx0509-sys/Liberation/issues).
When reporting a form that fills incorrectly, attach a redacted diagnosis JSON
(popup → Advanced → Download diagnosis JSON) and remove any personal data
first.

## Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md) for development and testing, and [SECURITY.md](SECURITY.md) for security reports.

## Acknowledgements & license

Liberation is a fork of [JobFill](https://github.com/zhuanglaihong/JobFill);
the original author attribution and MIT license are retained. See
[LICENSE](LICENSE).
