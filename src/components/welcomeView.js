import { APP_CONFIG, APP_ICON_SVG } from '../config.js';
import { DEVA_REGEX, latinToDevanagari, devaToLatin } from '../utils/transliterate.js';
import { LANGUAGES, POPULAR_LANG_CODES, MORE_LANG_CODES } from '../data/languages/index.js';
import { countCustomStrokes } from '../utils/customStrokes.js';

export function renderWelcomeView(container, state, handlers) {
  const activeLang = LANGUAGES[state.lang] || LANGUAGES.en;
  const letterTabs = activeLang.tabs.filter((t) => !t.isNumber);
  const numberTabs = activeLang.tabs.filter((t) => t.isNumber);
  const customCount = countCustomStrokes();

  const renderLangGroup = (codes) =>
    codes
      .map((code) => LANGUAGES[code])
      .filter(Boolean)
      .map(
        (cfg) => `
      <button type="button" class="wlang-card${cfg.code === state.lang ? ' active' : ''}" data-wlang="${cfg.code}" style="background:${cfg.color}">
        <span class="wlang-native ${cfg.code === 'ur' ? 'script-ur' : ''}">${cfg.name}</span>
        <span class="wlang-english">${cfg.englishName}</span>
      </button>
    `
      )
      .join('');

  const letterPillsHtml = letterTabs
    .map(
      (t) =>
        `<button type="button" class="btn-3d wcat-btn${t.key === state.tab ? ' active' : ''}" data-wcat="${t.key}">${t.label}</button>`
    )
    .join('');

  const numberPillsHtml = numberTabs
    .map(
      (t) =>
        `<button type="button" class="btn-3d wcat-btn num-pill${t.key === state.tab ? ' active' : ''}" data-wcat="${t.key}">${t.label}</button>`
    )
    .join('');

  const startLabel = state.mode === 'learn' ? 'Start Learning! 👀' : 'Start Writing! ✍️';

  container.innerHTML = `
    <div class="welcome-card">
      <div class="welcome-brand">
        <div class="welcome-icon-wrap">${APP_ICON_SVG}</div>
        <div>
          <h1 class="welcome-title">${APP_CONFIG.APP_NAME}</h1>
          <p class="welcome-sub">Ad-free 10-language Learn &amp; Write (Ages 2–4)</p>
        </div>
      </div>

      <!-- Child's Name + 3s Voice Test -->
      <div class="name-panel">
        <div class="name-inputs-grid">
          <div class="field-group">
            <label for="childNameInput" class="field-label">👧 Child's Name (English or देवनागरी)</label>
            <input id="childNameInput" type="text" maxlength="28" autocomplete="off" placeholder="e.g. Rutvi" class="text-input" value="${state.childNameEn.replace(/"/g, '&quot;')}" />
          </div>
          <div class="field-group">
            <label for="childNameDevaInput" class="field-label">🇮🇳 Spoken Name (देवनागरी / Native)</label>
            <input id="childNameDevaInput" type="text" maxlength="32" autocomplete="off" placeholder="e.g. रुत्वी" class="text-input deva" value="${state.childNameDeva.replace(/"/g, '&quot;')}" />
          </div>
        </div>
        <div class="name-voice-row">
          <p class="field-hint">Auto-filled for warm personalized voice praise</p>
          <button type="button" id="welcomeVoiceTestBtn" class="btn-3d voice-test-btn">🔊 Test ${activeLang.englishName} Voice (3s)</button>
        </div>
      </div>

      <!-- Step 1: Choose Mode -->
      <div class="step-block">
        <p class="step-heading"><span class="step-num">1</span> Choose Mode</p>
        <div class="mode-grid">
          <button type="button" id="modeLearnCard" class="mode-card learn-theme${state.mode === 'learn' ? ' selected' : ''}">
            ${state.mode === 'learn' ? '<span class="mode-check">✓</span>' : ''}
            <span class="mode-emoji">👀</span>
            <div>
              <div class="mode-title">Learn &amp; Remember</div>
              <div class="mode-desc">Pictures + stroke-memory pencil movie + chants</div>
            </div>
          </button>
          <button type="button" id="modeWriteCard" class="mode-card write-theme${state.mode === 'write' ? ' selected' : ''}">
            ${state.mode === 'write' ? '<span class="mode-check">✓</span>' : ''}
            <span class="mode-emoji">✍️</span>
            <div>
              <div class="mode-title">Write Practice</div>
              <div class="mode-desc">Real school rulings &amp; dotted tracing</div>
            </div>
          </button>
        </div>
      </div>

      <!-- Step 2: Choose Language (10 languages: Popular + More) -->
      <div class="step-block">
        <p class="step-heading"><span class="step-num">2</span> Choose Language (10)</p>
        <div class="lang-tier-label">Popular</div>
        <div class="welcome-lang-grid">${renderLangGroup(POPULAR_LANG_CODES)}</div>
        <div class="lang-tier-label" style="margin-top:8px;">More</div>
        <div class="welcome-lang-grid more-tier">${renderLangGroup(MORE_LANG_CODES)}</div>
      </div>

      <!-- Step 3: Choose Category -->
      <div class="step-block">
        <p class="step-heading"><span class="step-num">3</span> Choose Category</p>
        <div class="cat-group-grid">
          <div class="cat-row">
            <span class="cat-row-label">Letters</span>
            ${letterPillsHtml}
          </div>
          <div class="cat-row">
            <span class="cat-row-label">Numbers</span>
            ${numberPillsHtml}
          </div>
        </div>
      </div>

      <button type="button" id="startAppBtn" class="btn-3d start-btn${state.mode === 'learn' ? ' learn-start' : ''}">${startLabel}</button>

      <div class="welcome-pro-bar">
        <span id="welcomeTrialBadge" class="trial-badge${state.isProUnlocked ? ' pro-unlocked' : ''}">
          ${state.isProUnlocked ? '⭐ Full Kit Unlocked (Lifetime Access)' : `🎁 Free Trial (First ${APP_CONFIG.FREE_LIMIT} Free per Category)`}
        </span>
        <div class="welcome-util-grid${state.isProUnlocked ? ' single-col' : ''}">
          ${state.isProUnlocked ? '' : `<button type="button" id="welcomeUnlockBtn" class="btn-3d btn-unlock-cta">🔓 Unlock Full Kit (${APP_CONFIG.PRICE_LABEL})</button>`}
          <button type="button" id="welcomePdfBtn" class="btn-3d btn-pdf-cta">📄 Printable A4 PDF</button>
        </div>
        <button type="button" id="welcomeStudioBtn" class="btn-3d btn-studio-cta">
          ✍️ Record Your Own Hand (Stroke Studio)${customCount ? ` · ${customCount} saved` : ''}
        </button>
      </div>
    </div>

    <!-- Clickable Creator Credit ONLY on Welcome Screen -->
    <div class="credit-line">
      <button type="button" id="welcomeCreditBtn" class="credit-line-btn">Made by Sagar Deve</button>
    </div>
  `;

  const nameInp = container.querySelector('#childNameInput');
  const devaInp = container.querySelector('#childNameDevaInput');
  if (nameInp) {
    nameInp.addEventListener('input', () => {
      const val = nameInp.value.trim();
      if (DEVA_REGEX.test(val)) {
        state.childNameDeva = val;
        state.childNameEn = devaToLatin(val);
        if (devaInp) devaInp.value = state.childNameDeva;
      } else {
        state.childNameEn = val;
        if (!state.devaManuallyEdited) {
          state.childNameDeva = latinToDevanagari(val);
          if (devaInp) devaInp.value = state.childNameDeva;
        }
      }
      handlers.onNameChange();
    });
  }
  if (devaInp) {
    devaInp.addEventListener('input', () => {
      state.devaManuallyEdited = true;
      state.childNameDeva = devaInp.value.trim();
      handlers.onNameChange();
    });
  }

  container.querySelector('#welcomeVoiceTestBtn')?.addEventListener('click', handlers.onVoiceTest);
  container.querySelector('#modeLearnCard')?.addEventListener('click', () => handlers.onSelectMode('learn'));
  container.querySelector('#modeWriteCard')?.addEventListener('click', () => handlers.onSelectMode('write'));
  container.querySelectorAll('[data-wlang]').forEach((btn) => {
    btn.addEventListener('click', () => handlers.onSelectLang(btn.getAttribute('data-wlang')));
  });
  container.querySelectorAll('[data-wcat]').forEach((btn) => {
    btn.addEventListener('click', () => handlers.onSelectTab(btn.getAttribute('data-wcat')));
  });
  container.querySelector('#startAppBtn')?.addEventListener('click', handlers.onStart);
  container.querySelector('#welcomeUnlockBtn')?.addEventListener('click', handlers.onOpenUnlock);
  container.querySelector('#welcomePdfBtn')?.addEventListener('click', handlers.onOpenPdf);
  container.querySelector('#welcomeStudioBtn')?.addEventListener('click', handlers.onOpenStudio);
  container.querySelector('#welcomeCreditBtn')?.addEventListener('click', handlers.onOpenContact);
}
