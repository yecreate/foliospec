/**
 * FolioSpec by JoeLabs — Interactive UI Layer Walkthrough & Focus Mode (SPEC v1.0)
 * 1. Step-by-Step Guided Walkthrough Mode (DEFAULT — 1 stage at a time + Prev/Next bar;
 *    Smart Variable Engine scoped to Stage 00 in Step-by-Step mode; scrolls directly to active stage)
 * 2. Auto-Start Floating Spotlight Tour (8 steps, Hero-first, respects #hash links,
 *    persistent "Don't show automatically on startup" checkbox)
 */

(function () {
  "use strict";

  const MODE_STORAGE_KEY = "foliospec_view_mode_v2";
  const TOUR_DISABLE_KEY = "foliospec_tour_autostart_disabled_v1";

  const STAGE_IDS = [
    "stage-00",
    "stage-01",
    "stage-02",
    "stage-03",
    "stage-04",
    "ats-anatomy",
    "bs-decoder",
    "stage-05"
  ];

  const STAGE_LABELS = {
    "stage-00": "Stage 00 · Pre-Flight Prep",
    "stage-01": "Stage 01 · Master CV Architect",
    "stage-02": "Stage 02 · Zero-BS Auditor",
    "stage-03": "Stage 03 · Surgical Patcher",
    "stage-04": "Stage 04 · 30-Sec Role Tailor",
    "ats-anatomy": "Visual Spec · ATS Anatomy",
    "bs-decoder": "Signal Filter · AI BS Decoder",
    "stage-05": "Stage 05 · Final Launch Sign-Off"
  };

  const TOUR_STEPS = [
    {
      selector: ".spec-sheet",
      kicker: "TOUR 01 / 08 · OVERVIEW",
      title: "Welcome to FolioSpec by JoeLabs",
      body: "This 4-stage AI protocol turns rough notes or an old resume into a locked, ATS-clean .docx and .pdf Master CV—without broken layouts or endless AI nitpick loops."
    },
    {
      selector: "#variable-bar",
      kicker: "TOUR 02 / 08 · LIVE ENGINE",
      title: "Configure Once, Inject Everywhere",
      body: "Set your reference month, paper size (A4 or US Letter), page lock, and target role here. Every prompt block below updates live before you copy."
    },
    {
      selector: "#stage-00 .checklist-card",
      kicker: "TOUR 03 / 08 · STAGE 00",
      title: "Start With the Pre-Flight Checklist",
      body: "Gather your old CV, dates, public links, and training details first. Every checkmark saves automatically in your browser's local storage."
    },
    {
      selector: '[data-prompt-card="architect"]',
      kicker: "TOUR 04 / 08 · PROMPT #1",
      title: "One-Click Copy & AI Quick-Launch",
      body: "Hit Copy Prompt #1 to grab clean raw Markdown with your live variables already substituted, then jump straight into Claude or ChatGPT below."
    },
    {
      selector: "#stage-01 .human-gate",
      kicker: "TOUR 05 / 08 · QUALITY CONTROL",
      title: "Never Skip the Human Review Gates",
      body: "Each terracotta gate tells you exactly what to verify before letting the AI export files—stopping inflated timelines, ungrouped roles, and fake metrics."
    },
    {
      selector: "#stage-02 .stage-head",
      kicker: "TOUR 06 / 08 · CROSS-MODEL QA",
      title: "Audit Blind, Then Patch Surgically",
      body: "Run Stage 02 in a fresh chat on a second AI model for a zero-BS Go/No-Go verdict. If real blockers appear, apply ONLY those fixes using Stage 03."
    },
    {
      selector: "#anatomy-shell",
      kicker: "TOUR 07 / 08 · VISUAL REFERENCE",
      title: "Inspect the ATS Anatomy & BS Decoder",
      body: "Flip between an ATS-hostile template and FolioSpec's clean single-column standard—then use the BS Decoder below to separate real catches from AI noise."
    },
    {
      selector: "#stage-05 .checklist-card",
      kicker: "TOUR 08 / 08 · SHIP IT",
      title: "Verify Metadata, Click-Test & Ship",
      body: "Tick off these 5 final checks on your exported PDF to unlock the READY TO SUBMIT badge—then close the editor and start applying."
    }
  ];

  let currentMode = "wizard"; // DEFAULT: "wizard" (Step-by-Step) | "scroll" (Full Guide)
  let currentStageIndex = 0;

  let tourActive = false;
  let tourIndex = 0;
  let modeBeforeTour = "wizard";
  let rafSyncId = null;

  // DOM References
  let varPanelEl = null;
  let wizardBarEl = null;
  let wizardStepLabelEl = null;
  let wizardCounterEl = null;
  let wizardPrevBtn = null;
  let wizardNextBtn = null;
  let modeButtons = [];

  let tourLayerEl = null;
  let tourSpotlightEl = null;
  let tourPopoverEl = null;
  let tourKickerEl = null;
  let tourTitleEl = null;
  let tourBodyEl = null;
  let tourOptOutCheckbox = null;
  let tourDotsEl = null;
  let tourPrevBtn = null;
  let tourNextBtn = null;

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch {
      // Ignore private-mode storage blocks
    }
  }

  function isAutoStartDisabled() {
    return safeGet(TOUR_DISABLE_KEY) === "true";
  }

  // =========================================================================
  // 1. STEP-BY-STEP WALKTHROUGH MODE ("Step-by-Step" Default vs "Full Guide")
  // =========================================================================
  function injectModeSwitcher() {
    const stream = document.querySelector(".protocol-stream");
    varPanelEl = document.getElementById("variable-bar");
    if (!stream || !varPanelEl) return;

    const bar = document.createElement("div");
    bar.className = "walkthrough-bar";
    bar.id = "walkthrough-mode-bar";
    bar.innerHTML = `
      <div class="walkthrough-bar__left">
        <span class="mono-label">VIEW MODE</span>
        <div class="segmented-control" role="group" aria-label="Protocol display mode">
          <button type="button" class="seg-btn is-active" data-view-mode="wizard" aria-pressed="true">
            Step-by-Step
          </button>
          <button type="button" class="seg-btn" data-view-mode="scroll" aria-pressed="false">
            Full Guide
          </button>
        </div>
      </div>
      <button type="button" class="tour-trigger-pill" data-start-tour>
        <svg class="tour-trigger-pill__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <polygon points="10 8 16 12 10 16 10 8"></polygon>
        </svg>
        <span>Launch UI Walkthrough</span>
      </button>
    `;

    stream.insertBefore(bar, varPanelEl);

    // Bottom wizard stepper bar (visible in Step-by-Step mode)
    wizardBarEl = document.createElement("nav");
    wizardBarEl.className = "wizard-nav";
    wizardBarEl.id = "wizard-nav";
    wizardBarEl.setAttribute("aria-label", "Step-by-step protocol navigation");
    wizardBarEl.hidden = false;
    wizardBarEl.innerHTML = `
      <button type="button" class="btn btn--secondary wizard-nav__btn" id="wizard-prev">
        ← Previous Step
      </button>
      <div class="wizard-nav__meta">
        <span class="mono-label" id="wizard-counter">STEP 1 OF ${STAGE_IDS.length}</span>
        <strong id="wizard-step-label">${STAGE_LABELS[STAGE_IDS[0]]}</strong>
      </div>
      <button type="button" class="btn btn--primary wizard-nav__btn" id="wizard-next">
        Next Step →
      </button>
    `;
    stream.appendChild(wizardBarEl);

    modeButtons = Array.from(bar.querySelectorAll("[data-view-mode]"));
    wizardStepLabelEl = document.getElementById("wizard-step-label");
    wizardCounterEl = document.getElementById("wizard-counter");
    wizardPrevBtn = document.getElementById("wizard-prev");
    wizardNextBtn = document.getElementById("wizard-next");

    modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setViewMode(btn.dataset.viewMode || "wizard", true);
      });
    });

    if (wizardPrevBtn) {
      wizardPrevBtn.addEventListener("click", () => {
        if (currentStageIndex > 0) {
          showWizardStage(currentStageIndex - 1, true);
        }
      });
    }

    if (wizardNextBtn) {
      wizardNextBtn.addEventListener("click", () => {
        if (currentStageIndex < STAGE_IDS.length - 1) {
          showWizardStage(currentStageIndex + 1, true);
        } else {
          setViewMode("scroll", true);
        }
      });
    }

    // Intercept ANY internal stage or variable-bar link across navbar, sidebar, mobile stepper & hero
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"], [data-nav-target]');
      if (!link) return;

      const targetId =
        link.dataset.navTarget ||
        (link.getAttribute("href") || "").replace(/^#/, "");

      // Clicking "Configure Prompt Variables ↑" in Step-by-Step mode jumps cleanly to Stage 00's variable panel
      if (targetId === "variable-bar" && currentMode === "wizard") {
        e.preventDefault();
        showWizardStage(0, false);
        requestAnimationFrame(() => {
          if (varPanelEl) {
            varPanelEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
        return;
      }

      const idx = STAGE_IDS.indexOf(targetId);
      if (idx === -1) return;

      if (currentMode === "wizard") {
        e.preventDefault();
        showWizardStage(idx, true);
      } else {
        currentStageIndex = idx;
      }
    });
  }

  function syncNavHighlights(activeId) {
    const mobileTrack = document.getElementById("mobile-stepper-track");
    let activeMobilePill = null;

    document.querySelectorAll("[data-nav-target]").forEach((link) => {
      const isMatch = link.dataset.navTarget === activeId;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "location");
        if (link.classList.contains("mobile-step")) {
          activeMobilePill = link;
        }
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (activeMobilePill && mobileTrack && mobileTrack.offsetParent !== null) {
      const targetLeft =
        activeMobilePill.offsetLeft -
        (mobileTrack.clientWidth - activeMobilePill.offsetWidth) / 2;
      mobileTrack.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth"
      });
    }
  }

  function showWizardStage(index, scrollToTarget) {
    currentStageIndex = Math.max(0, Math.min(STAGE_IDS.length - 1, index));
    const activeId = STAGE_IDS[currentStageIndex];

    // Keep the "Configure Once" variable bar strictly inside Stage 00 (Pre-Flight Prep) in Step-by-Step mode
    if (varPanelEl) {
      const showVars = currentStageIndex === 0;
      varPanelEl.classList.toggle("is-wizard-hidden", !showVars);
      if (showVars) {
        varPanelEl.classList.add("is-inview");
      }
    }

    STAGE_IDS.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      const isActive = i === currentStageIndex;
      el.classList.toggle("is-wizard-hidden", !isActive);
      if (isActive) {
        el.classList.add("is-inview");
      }
    });

    if (wizardCounterEl) {
      wizardCounterEl.textContent = `STEP ${currentStageIndex + 1} OF ${STAGE_IDS.length}`;
    }
    if (wizardStepLabelEl) {
      wizardStepLabelEl.textContent = STAGE_LABELS[activeId] || activeId;
    }
    if (wizardPrevBtn) {
      wizardPrevBtn.disabled = currentStageIndex === 0;
    }
    if (wizardNextBtn) {
      wizardNextBtn.textContent =
        currentStageIndex === STAGE_IDS.length - 1
          ? "View Full Guide"
          : "Next Step →";
    }

    syncNavHighlights(activeId);

    if (scrollToTarget) {
      // Wait 1 frame after layout toggle so the browser scrolls directly onto the active stage heading
      requestAnimationFrame(() => {
        const scrollAnchor =
          currentStageIndex === 0 && varPanelEl
            ? varPanelEl
            : document.getElementById(activeId);
        if (scrollAnchor) {
          scrollAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    window.dispatchEvent(new Event("scroll"));
  }

  function setViewMode(mode, persist) {
    currentMode = mode === "scroll" ? "scroll" : "wizard";
    document.body.classList.toggle("is-wizard-mode", currentMode === "wizard");

    modeButtons.forEach((btn) => {
      const active = btn.dataset.viewMode === currentMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (currentMode === "wizard") {
      if (wizardBarEl) wizardBarEl.hidden = false;
      showWizardStage(currentStageIndex, false);
    } else {
      if (wizardBarEl) wizardBarEl.hidden = true;
      if (varPanelEl) {
        varPanelEl.classList.remove("is-wizard-hidden");
        varPanelEl.classList.add("is-inview");
      }
      STAGE_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.classList.remove("is-wizard-hidden");
          el.classList.add("is-inview");
        }
      });
      window.dispatchEvent(new Event("scroll"));
    }

    if (persist) {
      safeSet(MODE_STORAGE_KEY, currentMode);
    }
  }

  // =========================================================================
  // 2. INTERACTIVE SPOTLIGHT UI TOUR OVERLAY (WITH OPT-OUT CHECKBOX)
  // =========================================================================
  function buildTourOverlay() {
    tourLayerEl = document.createElement("div");
    tourLayerEl.className = "tour-layer";
    tourLayerEl.id = "tour-layer";
    tourLayerEl.hidden = true;
    tourLayerEl.setAttribute("role", "dialog");
    tourLayerEl.setAttribute("aria-modal", "true");
    tourLayerEl.setAttribute("aria-labelledby", "tour-popover-title");

    tourLayerEl.innerHTML = `
      <div class="tour-click-shield" id="tour-click-shield"></div>
      <div class="tour-spotlight" id="tour-spotlight" aria-hidden="true"></div>
      <div class="tour-popover" id="tour-popover">
        <div class="tour-popover__head">
          <span class="tour-kicker" id="tour-kicker">TOUR 01 / 08</span>
          <button type="button" class="tour-close-btn" id="tour-close" aria-label="Close UI walkthrough">✕</button>
        </div>
        <h3 class="tour-popover__title" id="tour-popover-title"></h3>
        <p class="tour-popover__body" id="tour-popover-body"></p>
        <label class="tour-optout" for="tour-disable-autostart">
          <input type="checkbox" class="tour-optout__input" id="tour-disable-autostart">
          <span class="tour-optout__box" aria-hidden="true"></span>
          <span class="tour-optout__text">Don't show automatically on startup</span>
        </label>
        <div class="tour-popover__foot">
          <div class="tour-dots" id="tour-dots" aria-hidden="true"></div>
          <div class="tour-actions">
            <button type="button" class="tour-btn tour-btn--ghost" id="tour-prev">← Back</button>
            <button type="button" class="tour-btn tour-btn--primary" id="tour-next">Next →</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(tourLayerEl);

    tourSpotlightEl = document.getElementById("tour-spotlight");
    tourPopoverEl = document.getElementById("tour-popover");
    tourKickerEl = document.getElementById("tour-kicker");
    tourTitleEl = document.getElementById("tour-popover-title");
    tourBodyEl = document.getElementById("tour-popover-body");
    tourOptOutCheckbox = document.getElementById("tour-disable-autostart");
    tourDotsEl = document.getElementById("tour-dots");
    tourPrevBtn = document.getElementById("tour-prev");
    tourNextBtn = document.getElementById("tour-next");

    if (tourDotsEl) {
      tourDotsEl.innerHTML = TOUR_STEPS.map((_, i) => `<span class="tour-dot" data-dot="${i}"></span>`).join("");
    }

    if (tourOptOutCheckbox) {
      tourOptOutCheckbox.checked = isAutoStartDisabled();
      tourOptOutCheckbox.addEventListener("change", () => {
        safeSet(TOUR_DISABLE_KEY, tourOptOutCheckbox.checked ? "true" : "false");
      });
    }

    document.getElementById("tour-close").addEventListener("click", closeTour);
    document.getElementById("tour-click-shield").addEventListener("click", closeTour);

    tourPrevBtn.addEventListener("click", () => {
      if (tourIndex > 0) goToTourStep(tourIndex - 1);
    });

    tourNextBtn.addEventListener("click", () => {
      if (tourIndex < TOUR_STEPS.length - 1) {
        goToTourStep(tourIndex + 1);
      } else {
        closeTour();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!tourActive) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeTour();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (tourIndex < TOUR_STEPS.length - 1) goToTourStep(tourIndex + 1);
        else closeTour();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (tourIndex > 0) goToTourStep(tourIndex - 1);
      }
    });
  }

  function positionTourElements() {
    if (!tourActive) return;
    const step = TOUR_STEPS[tourIndex];
    const target = step ? document.querySelector(step.selector) : null;
    if (!target || !tourSpotlightEl || !tourPopoverEl) return;

    const rect = target.getBoundingClientRect();
    const pad = 8;

    const spotTop = Math.max(6, rect.top - pad);
    const spotLeft = Math.max(6, rect.left - pad);
    const spotWidth = Math.min(window.innerWidth - 12, rect.width + pad * 2);
    const spotHeight = Math.min(window.innerHeight - 12, rect.height + pad * 2);

    tourSpotlightEl.style.top = `${spotTop}px`;
    tourSpotlightEl.style.left = `${spotLeft}px`;
    tourSpotlightEl.style.width = `${spotWidth}px`;
    tourSpotlightEl.style.height = `${spotHeight}px`;

    // On mobile (< 768px), CSS docks the popover cleanly at the bottom edge
    if (window.innerWidth < 768) {
      tourPopoverEl.style.top = "";
      tourPopoverEl.style.left = "";
      return;
    }

    const popRect = tourPopoverEl.getBoundingClientRect();
    const gap = 16;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // For Step 01 on wide desktop (right-hand spec sheet), place popover cleanly to its left if it fits
    if (tourIndex === 0 && spotLeft - popRect.width - gap >= 20) {
      const sideTop = Math.min(vh - popRect.height - 20, Math.max(96, spotTop));
      tourPopoverEl.style.top = `${sideTop}px`;
      tourPopoverEl.style.left = `${spotLeft - popRect.width - gap}px`;
      return;
    }

    let top = spotTop + spotHeight + gap;
    if (top + popRect.height > vh - 16) {
      top = spotTop - popRect.height - gap;
    }
    if (top < 16) {
      top = Math.max(16, vh - popRect.height - 20);
    }

    let left = spotLeft;
    if (left + popRect.width > vw - 20) {
      left = vw - popRect.width - 20;
    }
    if (left < 20) left = 20;

    tourPopoverEl.style.top = `${top}px`;
    tourPopoverEl.style.left = `${left}px`;
  }

  function schedulePositionSync() {
    if (!tourActive) return;
    if (rafSyncId) cancelAnimationFrame(rafSyncId);
    rafSyncId = requestAnimationFrame(() => {
      positionTourElements();
      rafSyncId = null;
    });
  }

  function goToTourStep(index) {
    tourIndex = Math.max(0, Math.min(TOUR_STEPS.length - 1, index));
    const step = TOUR_STEPS[tourIndex];
    const target = document.querySelector(step.selector);

    if (tourKickerEl) tourKickerEl.textContent = step.kicker;
    if (tourTitleEl) tourTitleEl.textContent = step.title;
    if (tourBodyEl) tourBodyEl.textContent = step.body;

    if (tourDotsEl) {
      tourDotsEl.querySelectorAll(".tour-dot").forEach((dot, i) => {
        dot.classList.toggle("is-active", i === tourIndex);
      });
    }

    if (tourPrevBtn) {
      tourPrevBtn.disabled = tourIndex === 0;
    }
    if (tourNextBtn) {
      tourNextBtn.textContent =
        tourIndex === TOUR_STEPS.length - 1 ? "Finish Tour ✓" : "Next →";
    }

    if (target) {
      const parentReveal = target.closest(".reveal");
      if (parentReveal) parentReveal.classList.add("is-inview");

      if (tourIndex === 0 && window.innerWidth >= 1024) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        target.scrollIntoView({
          behavior: "smooth",
          block: window.innerWidth < 768 ? "start" : "center"
        });
      }
    }

    positionTourElements();
    setTimeout(positionTourElements, 180);
    setTimeout(positionTourElements, 440);
  }

  function startTour() {
    if (!tourLayerEl) buildTourOverlay();

    if (tourOptOutCheckbox) {
      tourOptOutCheckbox.checked = isAutoStartDisabled();
    }

    modeBeforeTour = currentMode;
    if (currentMode === "wizard") {
      setViewMode("scroll", false);
    }

    tourActive = true;
    tourLayerEl.hidden = false;
    requestAnimationFrame(() => {
      tourLayerEl.classList.add("is-open");
      goToTourStep(0);
    });
  }

  function closeTour() {
    if (!tourActive || !tourLayerEl) return;
    const endedStep = tourIndex;
    tourActive = false;
    tourLayerEl.classList.remove("is-open");

    setTimeout(() => {
      if (!tourActive && tourLayerEl) {
        tourLayerEl.hidden = true;
      }
      if (modeBeforeTour === "wizard") {
        setViewMode("wizard", false);
        if (endedStep > 0) {
          showWizardStage(currentStageIndex, true);
        }
      }
    }, 220);
  }

  function maybeAutoStartTour() {
    if (isAutoStartDisabled()) return;

    const hash = (window.location.hash || "").trim();
    if (hash && hash !== "#top") return;

    const launch = () => {
      setTimeout(() => {
        if (!tourActive) startTour();
      }, 520);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(launch).catch(launch);
    } else {
      launch();
    }
  }

  function bindTourTriggers() {
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-start-tour]");
      if (trigger) {
        e.preventDefault();
        startTour();
      }
    });

    window.addEventListener("scroll", schedulePositionSync, { passive: true });
    window.addEventListener("resize", schedulePositionSync, { passive: true });
  }

  // =========================================================================
  // 3. BOOTSTRAP
  // =========================================================================
  function initTourSystem() {
    injectModeSwitcher();
    bindTourTriggers();

    const hashId = (window.location.hash || "").replace(/^#/, "");
    const hashIdx = STAGE_IDS.indexOf(hashId);
    if (hashIdx !== -1) {
      currentStageIndex = hashIdx;
    }

    const savedMode = safeGet(MODE_STORAGE_KEY);
    const initialMode = savedMode === "scroll" ? "scroll" : "wizard";
    setViewMode(initialMode, false);

    if (hashIdx !== -1 && initialMode === "wizard") {
      showWizardStage(hashIdx, true);
    }

    maybeAutoStartTour();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTourSystem);
  } else {
    initTourSystem();
  }
})();