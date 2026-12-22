<div align="center">

<br />

<a href="https://yecreate.github.io/foliospec/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="assets/logo-light.png">
    <img alt="FolioSpec by JoeLabs" src="assets/logo-light.png" height="72">
  </picture>
</a>

<h3>The 4-Stage AI Protocol for ATS-Clean, Recruiter-Ready CVs</h3>

<p>
  Stop getting trapped in broken two-column templates, hallucinated metrics, and endless AI nitpick loops.<br />
  <strong>FolioSpec</strong> turns rough notes or an old resume into a layout-locked, verified <code>.docx</code> + <code>.pdf</code> Master CV.
</p>

<p>
  <a href="https://yecreate.github.io/foliospec/">
    <img src="https://img.shields.io/badge/LIVE_INTERACTIVE_GUIDE-1B365D?style=for-the-badge&logo=githubpages&logoColor=F7F5F0" alt="Open Live Interactive Guide" />
  </a>
  <a href="#the-4-stage-protocol">
    <img src="https://img.shields.io/badge/SPEC-v1.0-B84A27?style=for-the-badge" alt="SPEC v1.0" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/LICENSE-MIT-1E6B47?style=for-the-badge" alt="MIT License" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Zero_Dependencies-HTML%20%7C%20CSS%20%7C%20JS-575B66?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/Works_With-Claude%20%C2%B7%20ChatGPT%20%C2%B7%20Gemini-575B66?style=flat-square" alt="Works with Claude, ChatGPT, and Gemini" />
  <img src="https://img.shields.io/badge/Storage-Local--First%20(No%20Tracking)-575B66?style=flat-square" alt="Local-First Privacy" />
</p>

</div>

---

## Interface Preview

<table>
  <tr>
    <td width="68%" valign="top">
      <img src="assets/screenshots/desktop-light.png" alt="FolioSpec Desktop Light Mode — Swiss Editorial Paper" />
      <p align="center"><sub><b>Desktop · Swiss Paper Light Mode</b> — Editorial hero &amp; 4-stage pipeline schematic</sub></p>
    </td>
    <td width="32%" valign="top">
      <img src="assets/screenshots/mobile-light.png" alt="FolioSpec Mobile Responsive Step-by-Step View" />
      <p align="center"><sub><b>Mobile · Responsive Stepper</b> — Touch-ready stage pills &amp; one-tap copy</sub></p>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <img src="assets/screenshots/desktop-dark-tour.png" alt="FolioSpec Desktop Dark Mode with Interactive Spotlight Tour" />
      <p align="center"><sub><b>Desktop · Charcoal Ink Dark Mode + Interactive Spotlight UI Walkthrough</b></sub></p>
    </td>
  </tr>
</table>

---

## Why FolioSpec Exists

Asking an AI to *"write me an ATS-friendly CV"* usually fails in one of three predictable ways:
1. **Broken Structure:** Two-column tables, text boxes, progress-bar skill dots, or running *"Page 1 of 2"* footers that slice straight through your text during ATS parsing.
2. **Credibility Traps:** Fabricated `[N]+` metrics, inflated multi-domain experience timelines, ungrouped concurrent roles (causing ATS date double-counting), or hidden PDF `Subject` metadata contradicting your visible headline.
3. **Endless AI Nitpick Loops:** Ask an AI to *"be ruthless"* and it will invent trivial defects forever—demanding missing GPAs, defensive disclaimers, or fake numbers on every bullet.

**FolioSpec** replaces guesswork with a repeatable 4-stage engineering pipeline—backed by strict layout locks, Human Review Gates, and anti-overthinking audit rules.

---

## The 4-Stage Protocol

Use the **[Interactive Web Guide](https://yecreate.github.io/foliospec/)** for live variable injection, one-click Markdown copying, and step-by-step walkthrough navigation—or grab the raw prompts straight from `/prompts/`:

| Stage | Prompt | Best Model | Purpose & Deliverable | Direct Links |
| :--- | :--- | :--- | :--- | :--- |
| **01 · BUILD** | **Master CV Architect** | Claude or ChatGPT *(Python export)* | 3-phase workflow: **Interview → Plain-Text Approval Gate → Matching `.docx` + `.pdf`** (0 tables, 0 footers, right-aligned tab dates, visual PDF self-check). | [Interactive Stage 01](https://yecreate.github.io/foliospec/#stage-01) · [`01-cv-architect.md`](prompts/01-cv-architect.md) |
| **02 · VERIFY** | **Zero-BS Cross-Model Auditor** | A **second** AI model *(fresh chat)* | Grounded 5-check audit across DOCX XML, rendered PDF, copy mechanics, timeline math, and compliance—blocks classic AI nitpicking loops with a hard **READY TO SUBMIT / FIX FIRST** verdict. | [Interactive Stage 02](https://yecreate.github.io/foliospec/#stage-02) · [`02-zero-bs-auditor.md`](prompts/02-zero-bs-auditor.md) |
| **03 · PATCH** | **Surgical Layout-Locked Patcher** | Same builder model from Stage 01 | Applies **ONLY** your approved audit fixes and syncs hidden `Title`/`Subject` metadata while strictly locking page count, margins, tab stops, and untouched bullets. | [Interactive Stage 03](https://yecreate.github.io/foliospec/#stage-03) · [`03-surgical-patcher.md`](prompts/03-surgical-patcher.md) |
| **04 · ADAPT** | **30-Second Role Tailor** | Claude, ChatGPT, or Gemini | Keeps your Master CV untouched for 80% of roles; adapts **ONLY 4 Modular Swap Zones** (Headline, Summary, Skills order, Top Projects) with line-length parity and zero fabrication. | [Interactive Stage 04](https://yecreate.github.io/foliospec/#stage-04) · [`04-role-tailor.md`](prompts/04-role-tailor.md) |

---

## Interactive Web Guide Features

* **Guided Step-by-Step Mode (Default) + Full Guide Mode:** Walk cleanly through one stage at a time (`00 Prep → 05 Launch`) with Prev/Next controls, or switch to the full scrollable reference view anytime.
* **Auto-Start Spotlight UI Walkthrough:** An 8-stop interactive overlay highlights every key control on first visit, with keyboard navigation (`←`, `→`, `Esc`) and a persistent *"Don't show automatically on startup"* checkbox.
* **Smart Prompt Variable Engine:** Set your **Reference Month/Year** (auto-detected), **Paper Size** (`A4` / `US Letter`), **Target Page Lock** (`Auto` / `1 Page` / `2 Pages`), and **Target Role** once in Stage 00—every prompt updates live before you click **Copy**.
* **One-Click Copy + Quick-Launch Bar:** Copies clean raw Markdown with substituted variables and gives instant launch shortcuts to **Claude**, **ChatGPT**, and **Gemini**.
* **Interactive ATS Trap vs. FolioSpec Clean Fix:** Side-by-side visual anatomy toggle showing *why* single-column right-tab architecture beats graphic resume templates.
* **AI BS Decoder:** Filterable breakdown of **Real Blockers** (hidden PDF metadata mismatch, intersecting footers, ungrouped concurrent roles) vs. **AI Overthinking** (missing GPA demands, forced `[N]+` metrics, defensive disclaimers).
* **Local-First Checklists & Theme Toggle:** Pre-Flight (`Stage 00`) and Final Launch (`Stage 05`) checklists plus Swiss Paper Light / Charcoal Ink Dark mode persist locally via `localStorage` with zero analytics or tracking.

---

## Repository Structure

```text
foliospec/
├── index.html                      # Main semantic editorial UI & Open Graph meta
├── README.md                       # Project documentation & prompt index
├── LICENSE                         # MIT License
├── .gitignore                      # OS & editor exclusions
├── .nojekyll                       # Direct static serving on GitHub Pages
├── assets/
│   ├── logo-light.png              # Transparent horizontal wordmark (Light Mode)
│   ├── logo-dark.png               # Transparent horizontal wordmark (Dark Mode)
│   ├── favicon.png                 # 1:1 "FS" monogram icon
│   └── screenshots/                # Desktop, mobile & Open Graph preview shots
├── css/
│   └── styles.css                  # Swiss Editorial design tokens & responsive grid
├── js/
│   ├── prompts-data.js             # Single source of truth for prompts & config
│   ├── app.js                      # Live variables, copy engine, checklists & theme
│   └── tour.js                     # Step-by-step mode & Spotlight UI Walkthrough
└── prompts/
    ├── 01-cv-architect.md          # Standalone Stage 01 prompt
    ├── 02-zero-bs-auditor.md       # Standalone Stage 02 prompt
    ├── 03-surgical-patcher.md      # Standalone Stage 03 prompt
    └── 04-role-tailor.md           # Standalone Stage 04 prompt
```

---

## Running Locally

FolioSpec is a pure static site with **zero build tools or npm packages required**:

1. Download or clone this repository.
2. Double-click **`index.html`** in any modern browser (works identically over local `file://` and live `https://`).
3. To customize prompt wording or defaults, edit **`js/prompts-data.js`** and the matching file inside **`/prompts/`**.

---

## License & Studio

Released under the **[MIT License](LICENSE)** — free to use, share, fork, and adapt.

<div align="center">
  <br />
  <sub>Crafted by <strong>JoeLabs</strong> · FolioSpec <code>SPEC v1.0</code></sub>
</div>