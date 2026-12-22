/**
 * FolioSpec by JoeLabs — Interactive Protocol Engine (SPEC v1.0)
 * Zero dependencies · Works via local file:// and GitHub Pages
 */

(function () {
  "use strict";

  const DATA = window.FOLIOSPEC_DATA;
  if (!DATA) {
    console.error("[FolioSpec] Missing window.FOLIOSPEC_DATA. Ensure js/prompts-data.js loads before js/app.js.");
    return;
  }

  // =========================================================================
  // 1. STORAGE KEYS & HELPERS
  // =========================================================================
  const STORAGE_KEYS = {
    theme: "foliospec_theme_v1",
    checks: "foliospec_checks_v1",
    vars: "foliospec_vars_v1"
  };

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }

  function getCurrentMonthYear() {
    const now = new Date();
    try {
      return new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric"
      }).format(now);
    } catch {
      const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];
      return `${months[now.getMonth()]} ${now.getFullYear()}`;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // =========================================================================
  // 2. TOAST NOTIFICATION SYSTEM
  // =========================================================================
  const toastEl = document.getElementById("toast");
  const toastMsgEl = document.getElementById("toast-msg");
  let toastHideTimer = null;
  let toastRemoveTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsgEl) return;

    clearTimeout(toastHideTimer);
    clearTimeout(toastRemoveTimer);

    toastMsgEl.textContent = message;
    toastEl.hidden = false;

    // Force layout frame so CSS transition triggers reliably
    requestAnimationFrame(() => {
      toastEl.classList.add("is-visible");
    });

    toastHideTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
      toastRemoveTimer = setTimeout(() => {
        toastEl.hidden = true;
      }, 240);
    }, 2600);
  }

  // =========================================================================
  // 3. SITE CONFIG SYNC (GitHub Links & Footer Year)
  // =========================================================================
  function initSiteConfig() {
    const githubUrl = DATA.siteConfig && DATA.siteConfig.githubUrl;
    if (githubUrl) {
      document.querySelectorAll("[data-github-link]").forEach((link) => {
        link.setAttribute("href", githubUrl);
      });
    }

    const footerYearEl = document.getElementById("footer-year");
    if (footerYearEl) {
      footerYearEl.textContent = String(new Date().getFullYear());
    }
  }

  // =========================================================================
  // 4. LIGHT / DARK THEME SWITCHER
  // =========================================================================
  function initTheme() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme, persist) {
      const normalized = theme === "dark" ? "dark" : "light";
      root.setAttribute("data-theme", normalized);

      if (themeMeta) {
        themeMeta.setAttribute("content", normalized === "dark" ? "#111317" : "#F7F5F0");
      }

      if (toggleBtn) {
        const nextLabel = normalized === "dark" ? "Switch to light theme" : "Switch to dark theme";
        toggleBtn.setAttribute("aria-label", nextLabel);
        toggleBtn.setAttribute("aria-pressed", String(normalized === "dark"));
      }

      if (persist) {
        safeStorageSet(STORAGE_KEYS.theme, normalized);
      }
    }

    // Light-first Swiss Paper default unless the user explicitly saved a choice
    const savedTheme = safeStorageGet(STORAGE_KEYS.theme);
    applyTheme(savedTheme || "light", false);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next, true);
        showToast(next === "dark" ? "Dark Ink mode enabled" : "Swiss Paper light mode enabled");
      });
    }
  }

  // =========================================================================
  // 5. SMART PROMPT VARIABLE ENGINE & LIVE RENDERING
  // =========================================================================
  const promptState = {
    CURRENT_DATE: getCurrentMonthYear(),
    PAPER_SIZE: "A4",
    TARGET_LENGTH: DATA.variableOptions.targetLengths[0],
    TARGET_ROLE: DATA.variableOptions.defaultRole
  };

  function getActiveVars() {
    return {
      CURRENT_DATE: promptState.CURRENT_DATE.trim() || getCurrentMonthYear(),
      PAPER_SIZE: promptState.PAPER_SIZE || "A4",
      TARGET_LENGTH: promptState.TARGET_LENGTH || DATA.variableOptions.targetLengths[0],
      TARGET_ROLE: promptState.TARGET_ROLE.trim() || DATA.variableOptions.defaultRole
    };
  }

  function renderPlainPrompt(template) {
    const vars = getActiveVars();
    return template.replace(/\{\{(CURRENT_DATE|PAPER_SIZE|TARGET_LENGTH|TARGET_ROLE)\}\}/g, (_, key) => {
      return vars[key] ?? "";
    });
  }

  function renderHighlightedPromptHtml(template) {
    const vars = getActiveVars();
    const escapedTemplate = escapeHtml(template);
    return escapedTemplate.replace(
      /\{\{(CURRENT_DATE|PAPER_SIZE|TARGET_LENGTH|TARGET_ROLE)\}\}/g,
      (_, key) => `<mark class="var-token">${escapeHtml(vars[key] ?? "")}</mark>`
    );
  }

  function renderAllPrompts() {
    DATA.prompts.forEach((promptObj) => {
      const codeEl = document.getElementById(`prompt-code-${promptObj.id}`);
      if (!codeEl) return;
      codeEl.innerHTML = renderHighlightedPromptHtml(promptObj.template);
    });
  }

  function saveVariables() {
    safeStorageSet(STORAGE_KEYS.vars, JSON.stringify({
      PAPER_SIZE: promptState.PAPER_SIZE,
      TARGET_LENGTH: promptState.TARGET_LENGTH,
      TARGET_ROLE: promptState.TARGET_ROLE
    }));
  }

  function initVariableBar() {
    const dateInput = document.getElementById("var-date");
    const lengthSelect = document.getElementById("var-length");
    const roleInput = document.getElementById("var-role");
    const paperButtons = document.querySelectorAll("#var-paper-group .seg-btn[data-paper]");

    // Restore saved paper/length/role choices (always keep CURRENT_DATE fresh to today's month/year)
    const savedRaw = safeStorageGet(STORAGE_KEYS.vars);
    if (savedRaw) {
      try {
        const parsed = JSON.parse(savedRaw);
        if (parsed.PAPER_SIZE && DATA.variableOptions.paperSizes.includes(parsed.PAPER_SIZE)) {
          promptState.PAPER_SIZE = parsed.PAPER_SIZE;
        }
        if (parsed.TARGET_LENGTH && DATA.variableOptions.targetLengths.includes(parsed.TARGET_LENGTH)) {
          promptState.TARGET_LENGTH = parsed.TARGET_LENGTH;
        }
        if (typeof parsed.TARGET_ROLE === "string" && parsed.TARGET_ROLE.trim()) {
          promptState.TARGET_ROLE = parsed.TARGET_ROLE;
        }
      } catch {
        // Ignore malformed localStorage payload
      }
    }

    // Sync inputs to initial state
    if (dateInput) {
      dateInput.value = promptState.CURRENT_DATE;
      dateInput.addEventListener("input", () => {
        promptState.CURRENT_DATE = dateInput.value;
        renderAllPrompts();
      });
    }

    if (lengthSelect) {
      lengthSelect.value = promptState.TARGET_LENGTH;
      lengthSelect.addEventListener("change", () => {
        promptState.TARGET_LENGTH = lengthSelect.value;
        saveVariables();
        renderAllPrompts();
      });
    }

    if (roleInput) {
      roleInput.value = promptState.TARGET_ROLE;
      roleInput.addEventListener("input", () => {
        promptState.TARGET_ROLE = roleInput.value;
        saveVariables();
        renderAllPrompts();
      });
    }

    paperButtons.forEach((btn) => {
      const isSelected = btn.dataset.paper === promptState.PAPER_SIZE;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));

      btn.addEventListener("click", () => {
        const chosen = btn.dataset.paper;
        if (!chosen || chosen === promptState.PAPER_SIZE) return;

        promptState.PAPER_SIZE = chosen;
        paperButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", String(active));
        });

        saveVariables();
        renderAllPrompts();
      });
    });

    // Hydrate all 4 full prompt templates immediately
    renderAllPrompts();
  }

  // =========================================================================
  // 6. ONE-CLICK COPY WITH FALLBACK & TACTILE BUTTON MORPH
  // =========================================================================
  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to textarea fallback
      }
    }

    // Universal fallback (handles local file:// protocol cleanly)
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }

    document.body.removeChild(textarea);
    return copied;
  }

  function initCopyButtons() {
    const promptMap = new Map(DATA.prompts.map((p) => [p.id, p]));
    const resetTimers = new WeakMap();

    document.querySelectorAll(".copy-btn[data-copy-prompt]").forEach((btn) => {
      const promptId = btn.dataset.copyPrompt;
      const promptObj = promptMap.get(promptId);
      if (!promptObj) return;

      const labelEl = btn.querySelector(".copy-btn__label");
      const defaultLabel = labelEl ? labelEl.textContent : "Copy Prompt";

      btn.addEventListener("click", async () => {
        const plainMarkdown = renderPlainPrompt(promptObj.template);
        const ok = await copyTextToClipboard(plainMarkdown);

        if (!ok) {
          showToast("Clipboard blocked — select and copy manually");
          return;
        }

        clearTimeout(resetTimers.get(btn));
        btn.classList.add("is-copied");
        if (labelEl) labelEl.textContent = "Copied!";

        showToast(`Copied Prompt #${parseInt(promptObj.stageNumber, 10)} (${promptObj.shortTitle}) with live variables`);

        const timer = setTimeout(() => {
          btn.classList.remove("is-copied");
          if (labelEl) labelEl.textContent = defaultLabel;
        }, 2100);
        resetTimers.set(btn, timer);
      });
    });
  }

  // =========================================================================
  // 7. PERSISTENT CHECKLISTS (STAGE 00 & STAGE 05)
  // =========================================================================
  function initChecklists() {
    const checkboxes = Array.from(document.querySelectorAll(".check-input[data-check-id]"));
    const preflightProgressEl = document.getElementById("preflight-progress");
    const launchProgressEl = document.getElementById("launch-progress");
    const railCounterEl = document.getElementById("rail-progress-counter");
    const readyBannerEl = document.getElementById("launch-ready-banner");

    let savedState = {};
    const raw = safeStorageGet(STORAGE_KEYS.checks);
    if (raw) {
      try {
        savedState = JSON.parse(raw) || {};
      } catch {
        savedState = {};
      }
    }

    function updateProgressUI() {
      const preflightBoxes = checkboxes.filter((cb) => cb.dataset.group === "preflight");
      const launchBoxes = checkboxes.filter((cb) => cb.dataset.group === "launch");

      const preDone = preflightBoxes.filter((cb) => cb.checked).length;
      const launchDone = launchBoxes.filter((cb) => cb.checked).length;
      const totalDone = preDone + launchDone;
      const totalAll = checkboxes.length;

      if (preflightProgressEl) {
        preflightProgressEl.textContent = `${preDone} of ${preflightBoxes.length} completed`;
      }
      if (launchProgressEl) {
        launchProgressEl.textContent = `${launchDone} of ${launchBoxes.length} verified`;
      }
      if (railCounterEl) {
        railCounterEl.textContent = `${totalDone} / ${totalAll} checks`;
      }
      if (readyBannerEl) {
        readyBannerEl.hidden = !(launchBoxes.length > 0 && launchDone === launchBoxes.length);
      }
    }

    function persistChecks() {
      const state = {};
      checkboxes.forEach((cb) => {
        if (cb.checked) state[cb.dataset.checkId] = true;
      });
      safeStorageSet(STORAGE_KEYS.checks, JSON.stringify(state));
    }

    // Hydrate saved state
    checkboxes.forEach((cb) => {
      cb.checked = Boolean(savedState[cb.dataset.checkId]);
      cb.addEventListener("change", () => {
        persistChecks();
        updateProgressUI();

        if (cb.dataset.group === "launch") {
          const launchBoxes = checkboxes.filter((b) => b.dataset.group === "launch");
          if (launchBoxes.every((b) => b.checked)) {
            showToast("All 5 Launch checks verified — READY TO SUBMIT!");
          }
        }
      });
    });

    // Reset buttons
    document.querySelectorAll("[data-reset-checklist]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.dataset.resetChecklist;
        checkboxes
          .filter((cb) => cb.dataset.group === group)
          .forEach((cb) => {
            cb.checked = false;
          });
        persistChecks();
        updateProgressUI();
        showToast(group === "launch" ? "Launch checklist reset" : "Pre-Flight checklist reset");
      });
    });

    updateProgressUI();
  }

  // =========================================================================
  // 8. INTERACTIVE ATS TRAP VS. FOLIOSPEC CLEAN ANATOMY TOGGLE
  // =========================================================================
  function initAnatomyToggle() {
    const shell = document.getElementById("anatomy-shell");
    if (!shell) return;

    const buttons = shell.querySelectorAll("[data-anatomy-btn]");
    const panes = shell.querySelectorAll("[data-anatomy-pane]");

    function setMode(mode) {
      shell.setAttribute("data-anatomy-mode", mode);

      buttons.forEach((btn) => {
        const active = btn.dataset.anatomyBtn === mode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      panes.forEach((pane) => {
        const visible = pane.dataset.anatomyPane === mode;
        pane.classList.toggle("is-visible", visible);
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetMode = btn.dataset.anatomyBtn;
        if (targetMode) setMode(targetMode);
      });
    });
  }

  // =========================================================================
  // 9. INTERACTIVE "AI BS DECODER" FILTER PILLS
  // =========================================================================
  function initBsDecoderFilters() {
    const filterButtons = document.querySelectorAll("[data-bs-filter]");
    const cards = document.querySelectorAll("#bs-decoder-grid .decoder-card[data-bs-type]");
    if (!filterButtons.length || !cards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.bsFilter || "all";

        filterButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", String(active));
        });

        cards.forEach((card) => {
          const matches = filter === "all" || card.dataset.bsType === filter;
          card.hidden = !matches;
        });
      });
    });
  }

  // =========================================================================
  // 10. READING PROGRESS BAR & SCROLL-SYNCED PIPELINE NAVIGATOR
  // =========================================================================
  function initScrollTracking() {
    const progressFill = document.getElementById("reading-progress-fill");
    const mobileTrack = document.getElementById("mobile-stepper-track");
    const navLinks = Array.from(document.querySelectorAll("[data-nav-target]"));

    const sectionIds = [
      "stage-00",
      "stage-01",
      "stage-02",
      "stage-03",
      "stage-04",
      "ats-anatomy",
      "bs-decoder",
      "stage-05"
    ];

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    let currentActiveId = "stage-00";
    let ticking = false;

    function setActiveSection(id) {
      if (!id) return;
      const targetLink = navLinks.find((l) => l.dataset.navTarget === id);
      if (id === currentActiveId && targetLink && targetLink.classList.contains("is-active")) {
        return;
      }
      currentActiveId = id;

      let activeMobilePill = null;

      navLinks.forEach((link) => {
        const isMatch = link.dataset.navTarget === id;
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

      // Horizontally center the active mobile pill without hijacking vertical scroll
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

    function updateOnScroll() {
      // 1. Update top GPU-accelerated reading progress bar
      if (progressFill) {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        progressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      // 2. In Step-by-Step mode, tour.js owns the active stage highlight — never override on scroll
      if (document.body.classList.contains("is-wizard-mode")) {
        ticking = false;
        return;
      }

      // 3. Determine active section in Full Guide mode using deterministic scroll threshold
      if (sections.length) {
        const threshold = window.innerHeight * 0.28;
        let active = sections[0].id;

        for (let i = 0; i < sections.length; i++) {
          const rect = sections[i].getBoundingClientRect();
          if (rect.top <= threshold) {
            active = sections[i].id;
          } else {
            break;
          }
        }

        // If scrolled all the way to the bottom, lock to final stage
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
          active = sections[sections.length - 1].id;
        }

        setActiveSection(active);
      }

      ticking = false;
    }

    function requestTick() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    }

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick, { passive: true });
    updateOnScroll();
  }

  // =========================================================================
  // 11. PROGRESSIVE GPU SCROLL REVEALS
  // =========================================================================
  function initScrollReveals() {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if (!revealEls.length) return;

    document.documentElement.classList.add("js-ready");

    // Immediately reveal elements already visible on load (zero above-the-fold flicker)
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-inview");
      }
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -48px 0px",
        threshold: 0.06
      }
    );

    revealEls.forEach((el) => {
      if (!el.classList.contains("is-inview")) {
        observer.observe(el);
      }
    });
  }

  // =========================================================================
  // 12. BOOTSTRAP
  // =========================================================================
  function init() {
    initSiteConfig();
    initTheme();
    initVariableBar();
    initCopyButtons();
    initChecklists();
    initAnatomyToggle();
    initBsDecoderFilters();
    initScrollTracking();
    initScrollReveals();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();