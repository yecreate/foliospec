/**
 * FolioSpec by JoeLabs — Single Source of Truth Data Module
 * Loaded as a standard script (window.FOLIOSPEC_DATA) so the site runs
 * identically via both local file:// preview and GitHub Pages hosting.
 */

window.FOLIOSPEC_DATA = {
  // =========================================================================
  // 1. SITE CONFIGURATION
  // =========================================================================
  siteConfig: {
    brandName: "FolioSpec",
    studioName: "JoeLabs",
    fullTitle: "FolioSpec by JoeLabs",
    tagline: "The 4-Stage AI Protocol for ATS-Clean, Recruiter-Ready CVs.",
    version: "SPEC v1.0",
    // TODO (Batch 6): Replace with the final repository URL once created
    // e.g., "https://github.com/yecreate/foliospec"
    githubUrl: "https://github.com/yecreate/foliospec",
    githubLabel: "GitHub Repository",
    aiLaunchTargets: [
      {
        id: "claude",
        name: "Open Claude",
        url: "https://claude.ai/new",
        note: "Best for Python DOCX/PDF export & visual page checks"
      },
      {
        id: "chatgpt",
        name: "Open ChatGPT",
        url: "https://chatgpt.com/",
        note: "Strong DOCX XML inspection & PDF page rendering"
      },
      {
        id: "gemini",
        name: "Open Gemini",
        url: "https://gemini.google.com/app",
        note: "Great for drafting, cross-model review & synthesis"
      }
    ]
  },

  // =========================================================================
  // 2. SMART PROMPT VARIABLE DEFAULTS
  // =========================================================================
  variableOptions: {
    paperSizes: ["A4", "US Letter"],
    targetLengths: [
      "Auto (1 exact page if <3 yrs experience; 2 exact pages if extensive work & projects)",
      "Exact 1 Page",
      "Exact 2 Pages"
    ],
    defaultRole: "Universal Master CV (internships, junior/mid roles, remote & on-site)"
  },

  // =========================================================================
  // 3. PRE-FLIGHT CHECKLIST (STAGE 00 — Saved to localStorage)
  // =========================================================================
  preflightChecklist: [
    {
      id: "pre-old-cv",
      label: "Gather your existing CV, LinkedIn export, or rough career notes",
      hint: "Even messy bullet lists or outdated resumes work—Stage 01 extracts the real substance."
    },
    {
      id: "pre-dates",
      label: "Verify exact start/end months for roles, education, and top projects",
      hint: "Prevents timeline math errors and clarifies concurrent or part-time overlapping roles."
    },
    {
      id: "pre-links",
      label: "Collect clean, working URLs (LinkedIn, GitHub, Portfolio, Credly)",
      hint: "Strip tracking parameters and confirm profiles are set to Public."
    },
    {
      id: "pre-certs",
      label: "Separate official proctored certifications from completed training courses",
      hint: "Honest labeling prevents background-check flags and technical interview traps."
    },
    {
      id: "pre-model",
      label: "Choose a code-capable AI model for Stage 01 (Claude or ChatGPT)",
      hint: "You need an AI that can run Python to build clean .docx + .pdf files and visually inspect rendered pages."
    }
  ],

  // =========================================================================
  // 4. THE 4-STAGE PROMPT SYSTEM
  // =========================================================================
  prompts: [
    {
      id: "architect",
      stageNumber: "01",
      code: "STAGE_01 // BUILD",
      shortTitle: "Master CV Architect",
      title: "Build Your ATS-Safe Master CV (DOCX + PDF)",
      badge: "3-Phase Guided Build",
      filename: "prompts/01-cv-architect.md",
      recommendedModels: "Claude or ChatGPT (Python file export enabled)",
      chatRule: "Start a brand-new chat with your old CV or rough notes attached.",
      variablesUsed: ["CURRENT_DATE", "PAPER_SIZE", "TARGET_LENGTH", "TARGET_ROLE"],
      summary:
        "Forces the AI to interview you first, draft plain text for your review, and only then generate matching single-column .docx and .pdf files with right-aligned tab stops and a visual page check.",
      expectedAiFlow: [
        {
          phase: "Phase 1 — Structured Interview",
          detail:
            "The AI pauses immediately and asks 5 numbered clarifying questions (target roles, page count, missing projects/links, concurrent/part-time framing, GPA preference). It will NOT generate the CV yet."
        },
        {
          phase: "Phase 2 — Full Text Draft",
          detail:
            "After your answers, the AI outputs the complete CV in chat plus a short summary of strategic framing decisions—and waits for your explicit approval."
        },
        {
          phase: "Phase 3 — Dual Export & Visual Check",
          detail:
            "Once approved, the AI generates matching FirstName_LastName_CV.docx and .pdf files, renders every PDF page as an image, and verifies page lock, alignment, hyperlinks, and metadata."
        }
      ],
      humanGate: {
        title: "Human Review Gate (Between Phase 2 & Phase 3)",
        points: [
          "Confirm total years of experience are separated honestly across domains (never imply 5 years in a tool you learned last month).",
          "Check that multiple roles at the same employer are grouped under ONE single employer header so ATS parsers do not double-count years.",
          "Verify academic prototypes are not phrased like live production or clinical deployments, and zero fabricated metrics snuck in."
        ]
      },
      deliverables: [
        "FirstName_LastName_CV.docx (editable ATS-clean master)",
        "FirstName_LastName_CV.pdf (exact layout-matched PDF)",
        "AI confirmation of visual page inspection"
      ],
      template: `You are a Senior Recruiter, ATS Architecture Specialist, and Executive CV Designer. Help me build a clean, modern, 100% ATS-friendly Master CV that looks sharp to human recruiters and works across job portals, remote platforms, and on-site applications.

### SESSION PARAMETERS
- **Current Reference Date:** {{CURRENT_DATE}} (treat dates up to this month as current/past, not future dates)
- **Paper Size:** {{PAPER_SIZE}}
- **Target Page Length:** {{TARGET_LENGTH}}
- **Target Scope / Role:** {{TARGET_ROLE}}

Follow this exact 3-phase workflow. Do NOT skip ahead to the next phase without my explicit approval.

---

### PHASE 1 — INTERVIEW FIRST (DO NOT GENERATE THE CV YET)
Read anything I attach or paste below (old CV, LinkedIn profile, rough notes, or nothing at all). Before writing a single line of the CV, ask me a concise, numbered set of specific questions to close every gap:
1. **Target & Scope:** Confirm my target roles, industries, and regions (e.g., local on-site, global remote, internships, freelance/contractor platforms) and whether I need a single universal base CV or a specialized angle.
2. **Page-Count Fit:** Evaluate my experience level and confirm whether **1 exact page** (students / under ~3 years of experience) or **2 exact pages** (extensive hands-on experience, projects, and certifications) is the strongest fit.
3. **Missing Substance:** Ask about any unlisted projects, work experience, tools, certifications, awards, languages, or verifiable links (LinkedIn, GitHub, portfolio, Credly/credential URLs) worth including.
4. **Accuracy & Framing Clarifications:** Clarify unclear date ranges, overlapping or concurrent roles, part-time vs. full-time vs. independent-contractor status, completed coursework/training vs. proctored official certifications, and academic prototypes vs. live production deployments.
5. **Optional Inclusions:** Ask whether to include GPA (advise omitting it unless competitive) and any relevant extracurriculars, competitions, or volunteering.

Stop here and wait for my answers before moving to Phase 2.

---

### PHASE 2 — TEXT DRAFT & HUMAN REVIEW GATE (DO NOT GENERATE FILES YET)
After I answer your questions:
1. Present the complete, polished CV text directly in chat first, structured cleanly by section.
2. Provide a brief bullet list summarizing key strategic framing choices you made (e.g., separating domain timelines accurately, grouping concurrent roles, clarifying prototype vs. production scope, or trimming redundant phrasing).
3. Ask for my explicit approval or requested edits before generating any downloadable files.

Stop here and wait for my sign-off before moving to Phase 3.

---

### PHASE 3 — GENERATE BOTH WORD (.DOCX) AND PDF (.PDF)
Once I approve the text, generate and provide **BOTH** word-for-word matching files named \`FirstName_LastName_CV.docx\` and \`FirstName_LastName_CV.pdf\` using these strict specifications:

**A. Strict ATS & Layout Architecture**
- **Single-column layout ONLY:** Use **0 tables**, **0 text boxes**, **0 floating shapes**, **0 skill bars or dot ratings**, **0 photos**, and **0 running headers or footers** (never add "Page 1 of 2" footers that slice through body text during ATS extraction).
- **Exact page lock:** Fit cleanly onto **{{TARGET_LENGTH}}** using **{{PAPER_SIZE}}** paper and clean \`0.5"\` margins on all sides (never 1.15 or 2.1 pages).
- **Eye-catching typography (zero gimmicks):**
  - Clean modern sans-serif font (\`Calibri\`, \`Arial\`, or \`Lato\`).
  - One restrained accent color (deep ink navy \`#1B365D\` or dark slate) used ONLY for the Name, bold ALL-CAPS Section Headers, and thin horizontal bottom border rules under each section header.
  - Dark charcoal (\`#222222\`) body text (\`9.5–10.5pt\`, \`1.08–1.12\` line spacing), muted gray (\`#555555\`) for dates/subtitles, and \`18–22pt\` bold Name.
  - Align all dates flush-right on the same line using **right-aligned tab stops** (never borderless tables) so human reviewers see crisp columns while ATS parsers read linearly.
- **Active clickable hyperlinks:** Format email, LinkedIn, GitHub/portfolio, and verified credential links as clickable hyperlinks with clean visible display text (strip raw \`https://www.\` clutter).
- **Synced hidden file metadata:** Set the DOCX and PDF document \`Title\` and \`Subject\` properties to match my visible CV headline verbatim—no leftover templates or mismatched job titles.

**B. Strict Content & Credibility Rules**
- **Zero fabrication:** Never invent metrics, percentages, deployment volumes, or tools I did not explicitly confirm.
- **Honest scope separation:** Separate years of experience accurately across domains (never imply total years apply equally to every skill listed). Clearly distinguish completed training/coursework from proctored certifications, label freelance/independent-contractor or part-time roles honestly, and describe academic prototypes accurately so they cannot be mistaken for live commercial or clinical systems.
- **Group concurrent roles:** If I held multiple roles at the same organization, group them under **one single employer header** so ATS parsers do not double-count total years of experience.
- **Clean editorial mechanics:** Enforce strict reverse-chronological ordering inside every section, complete grammatical sentences (zero fragments), consistent verb tenses (\`Present\` roles vs. completed deliverables), consistent punctuation, and no repeating the exact same achievement verbatim across three sections.

**C. Mandatory Visual Self-Check Before Delivery**
Render every page of the exported PDF as images and visually inspect them before handing over the files. Confirm:
1. Exact target page count with balanced bottom white space.
2. Zero clipped text, colliding lines, or hidden footers.
3. Zero right-aligned dates wrapping onto a second line.
4. Zero awkward hyphen breaks at line ends.
5. Zero single-word orphan lines (especially on the final line of Page 1 or Page 2).

---

Here is my current CV / background information to get started:
[ATTACH OLD CV OR PASTE YOUR NOTES HERE — OR WRITE "STARTING FROM SCRATCH"]`
    },
    {
      id: "auditor",
      stageNumber: "02",
      code: "STAGE_02 // VERIFY",
      shortTitle: "Zero-BS Auditor",
      title: "Cross-Model Pre-Submission Audit",
      badge: "Anti-Overthinking QA",
      filename: "prompts/02-zero-bs-auditor.md",
      recommendedModels: "A SECOND AI model (e.g., built in Claude → audit in ChatGPT or Gemini)",
      chatRule: "Open a FRESH chat and attach BOTH the final .pdf and .docx files.",
      variablesUsed: ["CURRENT_DATE", "TARGET_ROLE"],
      summary:
        "Runs a grounded 5-check audit across ATS internals, rendered PDF layout, copy mechanics, timeline math, and credibility—explicitly blocking classic AI nitpicking loops.",
      expectedAiFlow: [
        {
          phase: "Dual-File Structural Inspection",
          detail:
            "Checks DOCX XML structure (0 tables, 0 text boxes, hidden Title/Subject metadata) alongside the rendered PDF pages and text extraction layer."
        },
        {
          phase: "High-Signal Blocker Table",
          detail:
            "Lists ONLY real issues that genuinely hurt ATS parsing, recruiter trust, or background checks—with exact drop-in fixes—or states 'None — 0 blockers found.'"
        },
        {
          phase: "4-Axis Score & Go / No-Go Verdict",
          detail:
            "Scores ATS Safety, Visual & Page Fit, Copy & Mechanics, and Credibility & Compliance out of 100, ending with a clear READY TO SUBMIT or FIX FIRST verdict."
        }
      ],
      humanGate: {
        title: "Human Triage Gate (Filter Real Catches from Noise)",
        points: [
          "If the audit returns 0 blockers and READY TO SUBMIT, stop tweaking immediately and move to the Launch Checklist.",
          "If blockers appear, pick ONLY genuine defects (metadata mismatches, broken chronology, sentence fragments, unsupported claims) and feed them into Stage 03.",
          "Never run endless fresh audit loops—one clean cross-model audit plus one surgical patch is the sweet spot."
        ]
      },
      deliverables: [
        "Blockers Table (with exact drop-in fixes)",
        "Max 3 Optional Polish items",
        "4-Axis Score + READY TO SUBMIT / FIX FIRST verdict"
      ],
      template: `You are a pragmatic Senior Hiring Manager and ATS Quality Assurance Specialist conducting a FINAL PRE-SUBMISSION AUDIT on my CV (both PDF and DOCX attached).

### CONTEXT
- **Current Reference Date:** {{CURRENT_DATE}} — do NOT flag dates up to this month as future dates.
- **Target Scope / Role:** {{TARGET_ROLE}}

---

### ANTI-OVERTHINKING RULES (READ CAREFULLY)
Do NOT act like a pedantic critic trying to justify your response by manufacturing defects. If the CV is solid and has zero real blockers, state that plainly and declare it **READY TO SUBMIT**.

Explicitly **DO NOT** flag any of the following intentional, standard choices as defects:
- Omitting GPA (candidates intentionally leave off non-competitive GPAs).
- Not having synthetic numbers/metrics on every bullet (do NOT ask me to invent \`[N]+\` counts).
- Listing standard supporting/toolchain skills (e.g., Git, CSS, Bash, Office, basic lab/dev tools) without dedicating a full project bullet to each one.
- Omitting awkward negative disclaimers (e.g., writing "(not an official certification)" when an entry is already honestly labeled "Training" or "Course Completion").
- Omitting personal disclosures (photo, age, marital status, weekly availability, time zone, or employer ownership structure).
- Harmless stylistic choices (e.g., en-dashes vs. pipes, standard industry acronyms, or creative project/team names).

---

### RUN THESE 5 HIGH-SIGNAL CHECKS ONLY
1. **ATS & File Structure (Inspect DOCX XML internals + PDF text layer):** Flag hidden tables, text boxes, running headers/footers intersecting body text, scrambled reading order, non-clickable contact links, or mismatched hidden document properties (\`Title\` / \`Subject\` metadata contradicting the visible headline).
2. **Visual & Layout Inspection (Render PDF pages if supported; explicitly state if you cannot):** Verify exact 1- or 2-page lock, balanced white space, zero clipped/overlapping text, zero right-aligned dates wrapping onto a second line, and zero single-word orphan lines. If you only extracted raw text without inspecting rendered pages, state that clearly instead of guessing a visual score.
3. **Copy & Mechanics:** Catch genuine typos, grammatical sentence fragments, redundant phrasing (pleonasms like "shipping deployed"), awkward line-end hyphen splits, or inconsistent punctuation/verb tenses that hurt readability.
4. **Timeline, Math & Chronology:** Verify total years-of-experience claims against earliest start dates, verify reverse-chronological sorting inside every section, and flag separate overlapping entries for the same employer that could cause ATS parsers to double-count years.
5. **Real Credibility & Compliance Traps:** Flag ONLY genuine interview or background-check risks—headline claims completely unsupported by the CV, regulated title inflation, academic prototypes phrased like live commercial/clinical deployments, misleading course-vs-certification labels, employee vs. independent-contractor mismatches, or NDA/confidentiality leaks.

---

### REQUIRED OUTPUT FORMAT
1. **Blockers (Must Fix Before Submitting):**
   A table with columns: \`Section | Exact Quoted Text | Why It Actually Matters | Exact Drop-In Fix\`
   *(If none exist, write strictly: **"None — 0 blockers found."**)*
2. **Optional Polish (Maximum 3 Items — Safe to Ignore):**
   List at most 3 tiny high-value tweaks, or write **"None."**
3. **Scores & Hard Verdict:**
   Provide scores out of 100 for \`ATS Safety\`, \`Visual & Page Fit\`, \`Copy & Mechanics\`, and \`Credibility & Compliance\`, followed by a clear **READY TO SUBMIT** or **FIX FIRST** verdict.

[ATTACH FINAL .PDF AND .DOCX FILES HERE]`
    },
    {
      id: "patcher",
      stageNumber: "03",
      code: "STAGE_03 // PATCH",
      shortTitle: "Surgical Patcher",
      title: "Layout-Locked Surgical Patcher",
      badge: "Zero Layout Drift",
      filename: "prompts/03-surgical-patcher.md",
      recommendedModels: "Same code-capable AI used in Stage 01 (Claude or ChatGPT)",
      chatRule: "Attach your latest .docx and paste ONLY the approved fixes from Stage 02.",
      variablesUsed: ["PAPER_SIZE", "TARGET_LENGTH"],
      summary:
        "Solves the #1 post-audit frustration: applies ONLY your chosen text and metadata fixes while strictly locking page count, margins, tab stops, hyperlinks, and untouched sections.",
      expectedAiFlow: [
        {
          phase: "Strict Diff Application",
          detail:
            "Edits only the exact sections and document metadata properties you specify—never rewrites untouched bullets or re-styles your typography."
        },
        {
          phase: "Dual Re-Export",
          detail:
            "Outputs freshly synced .docx and .pdf files with matching Title/Subject metadata and 0 tables, 0 text boxes, and 0 running footers."
        },
        {
          phase: "6-Point Visual Diff Verification",
          detail:
            "Renders every page of the patched PDF to confirm zero page overflow, zero wrapped dates, and zero single-word orphan lines."
        }
      ],
      humanGate: {
        title: "Human Verification Gate (Final Sign-Off)",
        points: [
          "Open the patched PDF locally and visually confirm every single requested fix actually landed (never trust a summary without glancing at Page 1 & Page 2).",
          "Click-test your email, LinkedIn, GitHub, and credential links in a browser.",
          "Inspect PDF Document Properties (Ctrl+D / File → Properties) to confirm the hidden Subject matches your visible headline."
        ]
      },
      deliverables: [
        "Patched FirstName_LastName_CV.docx",
        "Patched FirstName_LastName_CV.pdf",
        "6-point layout & metadata lock confirmation"
      ],
      template: `Update the attached CV (\`.docx\`) by applying **ONLY** the exact content patches listed below, then export both updated, word-for-word matching files named \`FirstName_LastName_CV.docx\` and \`FirstName_LastName_CV.pdf\`.

### STRICT LAYOUT, ATS & PRESERVATION LOCK (DO NOT VIOLATE)
1. **Exact Page & Margin Lock:** Keep the document locked to **{{TARGET_LENGTH}}** on **{{PAPER_SIZE}}** paper with \`0.5"\` margins on all sides. Preserve the exact existing page-break split—do NOT let edits spill onto an extra page or create an awkward half-empty final page.
2. **Preserve ATS-Safe Structure:** Keep the exact existing single-column layout, font family, typography hierarchy, muted accent styling, and right-aligned tab stops for dates. Maintain **0 tables**, **0 text boxes**, **0 floating objects**, and **0 running headers or footers**.
3. **Preserve Active Hyperlinks:** Keep email, LinkedIn, GitHub/portfolio, and any credential links as clickable hyperlinks with clean visible text.
4. **Sync Hidden File Metadata:** Update both the DOCX and PDF document \`Title\` and \`Subject\` properties to match the updated visible headline verbatim (verify that any removed title or outdated phrasing is scrubbed from file metadata as well as visible text).
5. **Zero Unauthorized Edits:** Do NOT rewrite, shorten, reorder, or "improve" any section not explicitly listed below. Do NOT add a GPA, invent metrics, insert defensive disclaimers, or alter untouched titles, dates, or project names.
6. **Mandatory Visual Verification Before Delivering:** Render every page of the exported PDF as images and confirm: (a) exact page lock with balanced white space, (b) zero clipped or overlapping text, (c) zero wrapped right-aligned dates, (d) zero broken line-end hyphens, (e) zero single-word orphan lines, and (f) exact word-for-word parity between the \`.docx\` and \`.pdf\`.

---

### EXACT CONTENT PATCHES TO APPLY
*(Delete any unused slots below and paste ONLY the approved fixes from your Stage 02 audit.)*

**1. Header / Subtitle (optional — delete if unchanged):**
- Replace with: \`[PASTE EXACT NEW SUBTITLE]\`

**2. Professional Summary (optional — delete if unchanged):**
- Replace with: \`[PASTE EXACT NEW SUMMARY]\`

**3. Experience / Role Grouping (optional — delete if unchanged):**
- Section / Role to update: \`[ROLE NAME]\`
- Replace with: \`[PASTE EXACT UPDATED BLOCK]\`

**4. Skills / Projects / Other Micro-Edits:**
- In \`[SECTION NAME]\`, change \`[EXACT OLD TEXT]\` → \`[EXACT NEW TEXT]\`
- In \`[SECTION NAME]\`, change \`[EXACT OLD TEXT]\` → \`[EXACT NEW TEXT]\`

**5. Hidden File Metadata Sync:**
- Set \`Subject\` / \`Title\` metadata to: \`[e.g., CV — Your Updated Visible Headline]\`

---

### DELIVERABLES
Provide both updated files (\`FirstName_LastName_CV.docx\` and \`FirstName_LastName_CV.pdf\`) and confirm in a brief 1-paragraph checklist that all 6 preservation and visual checks passed.

[ATTACH YOUR CURRENT .DOCX FILE HERE]`
    },
    {
      id: "tailor",
      stageNumber: "04",
      code: "STAGE_04 // ADAPT",
      shortTitle: "30-Sec Role Tailor",
      title: "30-Second Modular Role Tailor",
      badge: "Swap-Zone Engine",
      filename: "prompts/04-role-tailor.md",
      recommendedModels: "Claude, ChatGPT, or Gemini",
      chatRule: "Run in a quick new chat whenever applying to a high-priority job description.",
      variablesUsed: ["TARGET_ROLE", "TARGET_LENGTH", "PAPER_SIZE"],
      summary:
        "Keeps your Master CV untouched for 80% of applications, and adapts ONLY the 4 high-leverage Swap Zones (Headline, Summary, Skills order, Top Projects) for specialized roles—zero fabrication.",
      expectedAiFlow: [
        {
          phase: "Match & Honest Gap Snapshot",
          detail:
            "Highlights your top 3 verified strengths for the role AND surfaces any genuine JD gaps separately so you never fake missing tools."
        },
        {
          phase: "4 Drop-In Swap Zones",
          detail:
            "Produces exact BEFORE → AFTER blocks for Headline, Summary, Skills ordering, and Project prioritization with matched line lengths."
        },
        {
          phase: "Optional 1-Click Export",
          detail:
            "Paste the 4 blocks into your .docx in 30 seconds, or ask the AI to apply them and export a role-specific .pdf with your layout locked."
        }
      ],
      humanGate: {
        title: "Human Honesty Check (Before Sending Tailored Copy)",
        points: [
          "Confirm every keyword added or surfaced in Skills and Summary is something you can confidently defend in a 2-minute technical interview question.",
          "Save tailored exports cleanly as FirstName_LastName_CV_CompanyName.pdf while keeping your universal Master CV untouched."
        ]
      },
      deliverables: [
        "Match & Honest Gap Snapshot",
        "4 Line-Length-Matched Drop-In Swap Zones",
        "Optional role-tailored .docx + .pdf export"
      ],
      template: `You are a Technical Recruiter and Precision CV Strategist. Adapt my verified Master CV to the specific Job Description below using **ONLY minimal, high-leverage Swap Zone edits** so I can tailor my application in under 30 seconds without rebuilding my layout or fabricating experience.

### SESSION PARAMETERS
- **Target Role / Angle:** {{TARGET_ROLE}}
- **Layout Lock:** {{TARGET_LENGTH}} ({{PAPER_SIZE}}) — all replacement text must preserve approximate line-length parity so page breaks stay locked.

---

### STRICT ANTI-FABRICATION & MINIMAL-DIFF RULES
1. **Zero Fabrication:** NEVER invent skills, tools, job responsibilities, certifications, or metrics that do not exist in my Master CV. If the Job Description asks for a requirement I do not have, list it honestly in the **Honest Gap Snapshot** instead of faking or inflating my experience.
2. **Touch ONLY the 4 Modular Swap Zones:** Leave my Education, Certifications, Experience history structure, formatting, and unrelated bullets untouched. Tailor ONLY:
   - **Swap Zone 1 — 1-Line Headline / Subtitle:** Shift domain emphasis toward the target role while staying 100% accurate and compliant.
   - **Swap Zone 2 — Professional Summary (2–3 sentences max):** Re-weight my real, verified proof points so a 7-second recruiter skim immediately sees alignment with the JD's top priorities.
   - **Swap Zone 3 — Skills Ordering & Grouping:** Reorder existing verified skills so the highest-relevance tools appear first in each line (mirror exact JD phrasing ONLY where truthful; zero keyword stuffing).
   - **Swap Zone 4 — Top Project Ordering & Micro-Emphasis:** Suggest the optimal ordering of my top 3–4 projects for this role (flagging if reordering changes strict chronology) and offer at most 2–3 surgical phrase adjustments that align terminology truthfully.
3. **Line-Length Parity:** Match the approximate character and line count of each original block in my Master CV so pasting these swaps will NOT overflow my page count or create orphan lines.

---

### REQUIRED OUTPUT FORMAT
1. **Match & Honest Gap Snapshot (Max 3 bullets each):**
   - **Strong Verified Matches:** The top 3 reasons my existing background fits this JD.
   - **Genuine Gaps (Do Not Fake):** Any key JD requirements missing from my CV so I can prepare honest interview talking points.
2. **Drop-In Swap Zones (Ready to Copy-Paste):**
   Present exact \`BEFORE → AFTER\` drop-in text blocks for Swap Zones 1–4, with a brief note confirming line-length parity.
3. **Fast-Export Option:**
   End by asking: *"Would you like me to apply these exact Swap Zones directly to your attached \`.docx\` and export a tailored \`.docx\` + \`.pdf\` while preserving your exact layout?"*

---

### MY VERIFIED MASTER CV
[ATTACH YOUR MASTER .DOCX/.PDF OR PASTE FULL TEXT HERE]

### TARGET JOB DESCRIPTION
[PASTE THE FULL JOB DESCRIPTION HERE]`
    }
  ],

  // =========================================================================
  // 5. INTERACTIVE "AI BS DECODER" CARDS (Real Blockers vs. AI Overthinking)
  // =========================================================================
  bsDecoderItems: [
    {
      id: "bs-metadata",
      type: "blocker",
      tag: "REAL BLOCKER",
      title: "Hidden PDF / DOCX Subject Metadata Mismatch",
      claim: "The visible headline says 'Software Developer', but hidden file properties still say 'Engineer'.",
      verdict:
        "Fix this every time. Enterprise ATS parsers and strict background reviewers read embedded Document Properties—sync Title & Subject in Stage 03 before exporting."
    },
    {
      id: "bs-footer",
      type: "blocker",
      tag: "REAL BLOCKER",
      title: "Running 'Page 1 of 2' Footer Slicing Body Text",
      claim: "PDF text extraction injects the running footer right through the middle of Certifications or Experience.",
      verdict:
        "Delete running headers and footers completely. A 1- or 2-page CV never needs page numbers, and removing them keeps ATS reading order 100% linear."
    },
    {
      id: "bs-scope",
      type: "blocker",
      tag: "REAL BLOCKER",
      title: "Inflated Multi-Domain Scope or 'Production' Claims",
      claim: "Summary implies 5+ years across all 4 listed domains, or calls an academic project 'validated in production'.",
      verdict:
        "Fix immediately. Separate exact timelines honestly across domains and drop unsupported 'production/commercial' adjectives before a technical interviewer challenges them."
    },
    {
      id: "bs-concurrent",
      type: "blocker",
      tag: "REAL BLOCKER",
      title: "Ungrouped Concurrent Roles at the Same Employer",
      claim: "Two overlapping 'Present' roles at the same company listed as separate employer entries.",
      verdict:
        "Group both roles under ONE single employer header. Older ATS date parsers sum separate blocks and falsely double-count your total years of experience."
    },
    {
      id: "bs-gpa",
      type: "noise",
      tag: "AI OVERTHINKING",
      title: "Demanding You Add a Missing GPA",
      claim: "AI flags 'Education section omits GPA' as a MAJOR credibility defect.",
      verdict:
        "Ignore completely. Candidates intentionally omit non-competitive GPAs—leaving a sub-3.0 GPA off your CV is universally standard practice."
    },
    {
      id: "bs-metrics",
      type: "noise",
      tag: "AI OVERTHINKING",
      title: "Forcing Synthetic '[N]+' Metrics on Every Bullet",
      claim: "AI tells you to stuff 'repaired [N]+ units' or 'ranked 1st of [N] teams' into every line.",
      verdict:
        "Ignore unless you have real, verifiable numbers. Fabricated or bloated counts crumble in 10 seconds during an interview."
    },
    {
      id: "bs-disclaimers",
      type: "noise",
      tag: "AI OVERTHINKING",
      title: "Adding Defensive Negative Disclaimers",
      claim: "AI tells you to write '(not an official certification)' next to an entry already titled 'Training (130 Hours)'.",
      verdict:
        "Ignore completely. Honest positive labels ('Course Completion', 'Training') are already transparent—negative disclaimers just look insecure."
    },
    {
      id: "bs-personal",
      type: "noise",
      tag: "AI OVERTHINKING",
      title: "Upwork-Style Bio Details & Personal Disclosures",
      claim: "AI suggests adding your time zone, weekly hours, headshot photo, or whether a past employer is family-owned.",
      verdict:
        "Ignore completely. Keep personal disclosures and photos off a universal CV—save availability and logistics for application forms or interviews."
    }
  ],

  // =========================================================================
  // 6. FINAL LAUNCH CHECKLIST (STAGE 05 — Saved to localStorage)
  // =========================================================================
  launchChecklist: [
    {
      id: "launch-rename",
      label: "Rename final file cleanly to FirstName_LastName_CV.pdf",
      hint: "Strip version clutter like _v3, _final, or _edited before uploading to portals."
    },
    {
      id: "launch-pages",
      label: "Visual skim confirms exact 1- or 2-page fit with zero orphan lines",
      hint: "Check the bottom line of every page and verify no right-aligned dates wrapped."
    },
    {
      id: "launch-links",
      label: "Click-test every hyperlink in an Incognito browser window",
      hint: "Confirm email, LinkedIn, GitHub, portfolio, and Credly links resolve publicly without login walls."
    },
    {
      id: "launch-meta",
      label: "Inspect PDF Document Properties (Ctrl+D / Cmd+D) for clean metadata",
      hint: "Ensure hidden Title and Subject match your visible headline—no leftover draft titles."
    },
    {
      id: "launch-stop",
      label: "Close the editor and start applying",
      hint: "Once Stage 02 returns 0 blockers and your patches land, stop looping—use Stage 04 only for tailored high-priority roles."
    }
  ]
};