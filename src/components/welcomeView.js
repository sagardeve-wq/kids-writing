import { APP_CONFIG, APP_ICON_SVG } from '../config.js';
import { DEVA_REGEX, latinToDevanagari, devaToLatin } from '../utils/transliterate.js';
import { LANGUAGES, POPULAR_LANG_CODES, MORE_LANG_CODES } from '../data/languages/index.js';
import { countCustomStrokes, getCustomStrokes } from '../utils/customStrokes.js';
import { getRawStrokesForChar } from './printWorkbook.js';
import { getNotebookLayout, mapPointToLayout, parsePathString } from '../utils/geometry.js';

// WCAG AA >= 5.0:1 accessible jewel-tone card backgrounds against crisp white text
export const LANG_CARD_COLORS = {
  en: '#4338ca', // indigo-700
  hi: '#c2410c', // deep saffron
  mr: '#047857', // deep emerald
  te: '#0369a1', // deep sky
  ta: '#be123c', // deep crimson
  pa: '#9a3412', // rich terracotta (distinct from Hindi)
  gu: '#7e22ce', // deep violet
  ml: '#0e7490', // deep teal-cyan
  ur: '#3730a3', // royal indigo
  bn: '#b45309'  // deep ochre-amber
};

const SPOTLIGHT_SAMPLE = {
  en: { char: 'B', tab: 'ABC' },
  hi: { char: 'क', tab: 'vyanjan' },
  mr: { char: 'क', tab: 'vyanjan' },
  te: { char: 'క', tab: 'vyanjan' },
  ta: { char: 'க', tab: 'vyanjan' },
  pa: { char: 'ਕ', tab: 'vyanjan' },
  gu: { char: 'ક', tab: 'vyanjan' },
  ml: { char: 'ക', tab: 'vyanjan' },
  ur: { char: 'ب', tab: 'letters' },
  bn: { char: 'ক', tab: 'vyanjan' }
};

function escapeAttr(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildSpotlightPreviewSvg(langCfg) {
  const sample = SPOTLIGHT_SAMPLE[langCfg.code] || SPOTLIGHT_SAMPLE.en;
  const lay = getNotebookLayout(langCfg.code, sample.tab, 120, 120, langCfg.rulingType);
  const rawStrokes = getRawStrokesForChar(sample.char, langCfg, sample.tab);
  const isCustomSample = !!getCustomStrokes(langCfg.code, sample.tab, sample.char);
  const accent = LANG_CARD_COLORS[langCfg.code] || '#0f766e';

  let rulings = '';
  if (lay.kind === '4line-cap' || lay.kind === '4line-small') {
    rulings = lay.lines
      .map(
        (ln) =>
          `<line x1="0" y1="${ln.y.toFixed(1)}" x2="120" y2="${ln.y.toFixed(1)}" stroke="${ln.color}" stroke-width="1.3" opacity="0.65"/>`
      )
      .join('');
  } else if (lay.kind === 'urdu-rtl') {
    rulings =
      `<line x1="0" y1="${lay.midY.toFixed(1)}" x2="120" y2="${lay.midY.toFixed(1)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>` +
      `<line x1="0" y1="${lay.baseY.toFixed(1)}" x2="120" y2="${lay.baseY.toFixed(1)}" stroke="#60a5fa" stroke-width="1.6"/>`;
  } else {
    rulings =
      `<line x1="0" y1="${lay.topY.toFixed(1)}" x2="120" y2="${lay.topY.toFixed(1)}" stroke="#93c5fd" stroke-width="1.3"/>` +
      `<line x1="0" y1="${lay.botY.toFixed(1)}" x2="120" y2="${lay.botY.toFixed(1)}" stroke="#93c5fd" stroke-width="1.3"/>` +
      `<line x1="0" y1="${lay.matraY.toFixed(1)}" x2="120" y2="${lay.matraY.toFixed(1)}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>`;
  }

  let ghostY = 60;
  let ghostSize = 68;
  if (lay.kind === '4line-cap') {
    ghostY = (lay.lines[0].y + lay.lines[2].y) / 2 + 2;
    ghostSize = Math.round((lay.lines[2].y - lay.lines[0].y) * 1.38);
  } else if (lay.kind === 'urdu-rtl') {
    ghostY = (lay.topY + lay.baseY) / 2 + 2;
    ghostSize = Math.round((lay.baseY - lay.topY) * 1.15);
  } else if (lay.topY != null && lay.botY != null) {
    ghostY = (lay.topY + lay.botY) / 2 + 2;
    ghostSize = Math.round((lay.botY - lay.topY) * 1.24);
  }

  let strokeMarkup = '';
  rawStrokes.forEach((d, idx) => {
    const parsed = parsePathString(d);
    if (!parsed.points.length) return;
    const pts = parsed.points.map((p) => mapPointToLayout(p, lay));
    const delay = (idx * 0.65).toFixed(2);
    if (parsed.isDot) {
      strokeMarkup += `<circle cx="${pts[0].x.toFixed(1)}" cy="${pts[0].y.toFixed(1)}" r="3.6" fill="${accent}" class="spot-dot" style="animation-delay:${delay}s"/>`;
    } else {
      const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
      strokeMarkup += `<path d="${pathD}" fill="none" stroke="${accent}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" pathLength="1" class="spot-stroke" style="animation-delay:${delay}s"/>`;
      strokeMarkup += `<circle cx="${pts[0].x.toFixed(1)}" cy="${pts[0].y.toFixed(1)}" r="5" fill="#16a34a" stroke="#ffffff" stroke-width="1.6"/>`;
      strokeMarkup += `<text x="${pts[0].x.toFixed(1)}" y="${(pts[0].y + 0.5).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="6.4" font-weight="900" fill="#ffffff">${idx + 1}</text>`;
    }
  });

  return {
    sample,
    isCustomSample,
    svg: `
      <svg viewBox="0 0 120 120" class="spotlight-svg" role="img" aria-label="Animated continuous handwriting preview for ${escapeAttr(sample.char)} in ${escapeAttr(langCfg.englishName)}">
        <rect x="0" y="0" width="120" height="120" rx="14" fill="#fffdf7"/>
        ${rulings}
        <text x="60" y="${ghostY.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="${ghostSize}" font-weight="700" fill="rgba(15,23,42,0.11)" style="font-family:${langCfg.fontFamily}">${sample.char}</text>
        ${strokeMarkup}
      </svg>
    `
  };
}

let lastFocusSelector = null;

export function renderWelcomeView(container, state, handlers) {
  const activeLang = LANGUAGES[state.lang] || LANGUAGES.en;
  const letterTabs = activeLang.tabs.filter((t) => !t.isNumber);
  const numberTabs = activeLang.tabs.filter((t) => t.isNumber);
  const customCount = countCustomStrokes();
  const customLangCount = countCustomStrokes(activeLang.code);
  const preview = buildSpotlightPreviewSvg(activeLang);

  const renderLangGroup = (codes) =>
    codes
      .map((code) => LANGUAGES[code])
      .filter(Boolean)
      .map((cfg) => {
        const isActive = cfg.code === state.lang;
        const bg = LANG_CARD_COLORS[cfg.code] || cfg.color;
        return `
      <button type="button" class="wlang-card${isActive ? ' active' : ''}" data-wlang="${cfg.code}" aria-pressed="${isActive}" style="background:${bg}">
        ${isActive ? '<span class="wlang-check" aria-hidden="true">✓</span>' : ''}
        <span class="wlang-native ${cfg.code === 'ur' ? 'script-ur' : ''}">${cfg.name}</span>
        <span class="wlang-english">${cfg.englishName}</span>
      </button>
    `;
      })
      .join('');

  const letterPillsHtml = letterTabs
    .map((t) => {
      const isActive = t.key === state.tab;
      return `<button type="button" class="btn-3d wcat-btn${isActive ? ' active' : ''}" data-wcat="${t.key}" aria-pressed="${isActive}">${t.label}</button>`;
    })
    .join('');

  const numberPillsHtml = numberTabs
    .map((t) => {
      const isActive = t.key === state.tab;
      return `<button type="button" class="btn-3d wcat-btn num-pill${isActive ? ' active' : ''}" data-wcat="${t.key}" aria-pressed="${isActive}">${t.label}</button>`;
    })
    .join('');

  const startLabel = state.mode === 'learn' ? 'Start Learning!' : 'Start Writing!';
  const startIcon = state.mode === 'learn' ? '👀' : '✍️';
  const customStatusText = customCount
    ? `${customCount} custom ${customCount === 1 ? 'letter' : 'letters'} saved${customLangCount ? ` (${customLangCount} in ${activeLang.englishName})` : ''}`
    : 'Default 1-stroke guides ready — personalize any letter anytime';

  container.innerHTML = `
    <div class="welcome-layout">
      <!-- LEFT COLUMN (Desktop Hero + Stroke Studio Spotlight; Stacks gracefully on Mobile) -->
      <div class="welcome-hero-col">
        <header class="welcome-masthead">
          <div class="welcome-icon-wrap" aria-hidden="true">${APP_ICON_SVG}</div>
          <div class="welcome-brand-copy">
            <h1 class="welcome-title">${APP_CONFIG.APP_NAME}</h1>
            <p class="welcome-sub">Multilingual Learn &amp; Write notebook for ages 2–4</p>
            <p class="welcome-trust">Ad-free · 10 Languages · Numbers 1–50 · First ${APP_CONFIG.FREE_LIMIT} Free</p>
          </div>
        </header>

        <!-- Compact Mobile-Only Jump Strip so Stroke Studio is visible above the fold on small phones -->
        <button type="button" id="welcomeStudioTopBtn" class="studio-mobile-strip">
          <span class="studio-strip-icon" aria-hidden="true">✍️</span>
          <span class="studio-strip-text">
            <strong>Teach in Your Own Handwriting</strong>
            <small>${customCount ? `${customCount} custom saved · Tap to open Studio` : 'Record your exact strokes in Stroke Studio'}</small>
          </span>
          <span class="studio-strip-arrow" aria-hidden="true">→</span>
        </button>

        <!-- SIGNATURE FEATURE SPOTLIGHT: STROKE STUDIO -->
        <section class="studio-spotlight" aria-labelledby="studioSpotlightTitle">
          <div class="spotlight-top-row">
            <div class="spotlight-copy">
              <p class="spotlight-kicker">Parent Studio · Included Free</p>
              <h2 id="studioSpotlightTitle" class="spotlight-title">Teach in Your Own Handwriting</h2>
              <p class="spotlight-desc">
                Every family shapes letters differently. Trace any letter or digit once over real school rulings in your natural flow — your child learns and traces <strong>your exact strokes</strong> in Learn Mode, Write Mode, and printable A4 PDFs.
              </p>
            </div>
            <div class="spotlight-preview-card">
              ${preview.svg}
              <span class="spotlight-preview-caption">
                ${preview.isCustomSample ? 'Your hand ✓' : `${activeLang.englishName} · 1-stroke`}
              </span>
            </div>
          </div>

          <ol class="spotlight-steps" aria-label="How Stroke Studio works">
            <li><span class="spot-step-num" aria-hidden="true">1</span><span>Trace over the faint font guide</span></li>
            <li><span class="spot-step-num" aria-hidden="true">2</span><span>Preview &amp; save to your device</span></li>
            <li><span class="spot-step-num" aria-hidden="true">3</span><span>Your child traces your style</span></li>
          </ol>

          <div class="spotlight-cta-row">
            <button type="button" id="welcomeStudioBtn" class="btn-3d btn-studio-primary">
              <span aria-hidden="true">✍️</span>
              <span>Open Stroke Studio</span>
              ${customCount ? `<span class="studio-count-pill">${customCount} saved</span>` : ''}
            </button>
            <span class="spotlight-status" aria-live="polite">${customStatusText}</span>
          </div>
        </section>

        <!-- Desktop Parent Utilities & Credit -->
        <footer class="welcome-footer desktop-only-footer">
          <span class="trial-badge-inline${state.isProUnlocked ? ' pro-unlocked' : ''}">
            ${state.isProUnlocked ? '⭐ Full Kit Unlocked' : `🎁 First ${APP_CONFIG.FREE_LIMIT} per category free`}
          </span>
          <div class="footer-link-row">
            <button type="button" class="footer-action-link" data-action="pdf">📄 Printable A4 PDF</button>
            ${state.isProUnlocked ? '' : `<button type="button" class="footer-action-link unlock-link" data-action="unlock">🔓 Unlock Full Kit (${APP_CONFIG.PRICE_LABEL})</button>`}
            <button type="button" id="welcomeCreditBtnDesktop" class="credit-line-btn" data-action="contact">Made by Sagar Deve</button>
          </div>
        </footer>
      </div>

      <!-- RIGHT COLUMN: Accessible, Paper-Clean 3-Step Quick-Start Setup -->
      <main class="welcome-setup-card" aria-labelledby="setupCardTitle">
        <div class="setup-head">
          <h2 id="setupCardTitle" class="setup-title">Quick Setup</h2>
          <span class="setup-subtitle">Pick once, then hand to your child</span>
        </div>

        <!-- Optional Child Name + Voice Check -->
        <div class="name-panel">
          <div class="name-inputs-grid">
            <div class="field-group">
              <label for="childNameInput" class="field-label">Child's name (optional)</label>
              <input id="childNameInput" type="text" maxlength="28" autocomplete="given-name" placeholder="e.g. Rutvi" class="text-input" value="${escapeAttr(state.childNameEn)}" />
            </div>
            <div class="field-group">
              <label for="childNameDevaInput" class="field-label">Spoken / native name</label>
              <input id="childNameDevaInput" type="text" maxlength="32" autocomplete="off" placeholder="e.g. रुत्वी" class="text-input deva" value="${escapeAttr(state.childNameDeva)}" />
            </div>
          </div>
          <div class="name-voice-row">
            <p class="field-hint">Auto-transliterated for warm voice praise</p>
            <button type="button" id="welcomeVoiceTestBtn" class="btn-3d voice-test-btn">
              <span aria-hidden="true">🔊</span> Test ${activeLang.englishName} Voice
            </button>
          </div>
        </div>

        <!-- Step 1: Choose Mode -->
        <fieldset class="step-fieldset">
          <legend class="step-heading"><span class="step-num" aria-hidden="true">1</span> Choose Mode</legend>
          <div class="mode-grid">
            <button type="button" id="modeLearnCard" class="mode-card learn-theme${state.mode === 'learn' ? ' selected' : ''}" aria-pressed="${state.mode === 'learn'}">
              ${state.mode === 'learn' ? '<span class="mode-check" aria-hidden="true">✓</span>' : ''}
              <span class="mode-emoji" aria-hidden="true">👀</span>
              <span class="mode-copy">
                <span class="mode-title">Learn &amp; Remember</span>
                <span class="mode-desc">Pictures, pencil movie &amp; chants</span>
              </span>
            </button>
            <button type="button" id="modeWriteCard" class="mode-card write-theme${state.mode === 'write' ? ' selected' : ''}" aria-pressed="${state.mode === 'write'}">
              ${state.mode === 'write' ? '<span class="mode-check" aria-hidden="true">✓</span>' : ''}
              <span class="mode-emoji" aria-hidden="true">✍️</span>
              <span class="mode-copy">
                <span class="mode-title">Write Practice</span>
                <span class="mode-desc">School rulings &amp; dotted tracing</span>
              </span>
            </button>
          </div>
        </fieldset>

        <!-- Step 2: Choose Language (10) -->
        <fieldset class="step-fieldset">
          <legend class="step-heading"><span class="step-num" aria-hidden="true">2</span> Choose Language (10)</legend>
          <div class="lang-tier-label">Popular</div>
          <div class="welcome-lang-grid">${renderLangGroup(POPULAR_LANG_CODES)}</div>
          <div class="lang-tier-label tier-more">More</div>
          <div class="welcome-lang-grid more-tier">${renderLangGroup(MORE_LANG_CODES)}</div>
        </fieldset>

        <!-- Step 3: Choose Category -->
        <fieldset class="step-fieldset">
          <legend class="step-heading"><span class="step-num" aria-hidden="true">3</span> Choose Category</legend>
          <div class="cat-group-grid">
            <div class="cat-row">
              <span class="cat-row-label">Letters</span>
              <div class="cat-pills">${letterPillsHtml}</div>
            </div>
            <div class="cat-row">
              <span class="cat-row-label">Numbers</span>
              <div class="cat-pills">${numberPillsHtml}</div>
            </div>
          </div>
        </fieldset>

        <button type="button" id="startAppBtn" class="btn-3d start-btn${state.mode === 'learn' ? ' learn-start' : ''}">
          <span>${startLabel}</span>
          <span aria-hidden="true">${startIcon}</span>
        </button>

        <!-- Compact Mobile Utility Bar (Unlock + PDF) -->
        <div class="welcome-pro-bar mobile-only-pro">
          <span id="welcomeTrialBadge" class="trial-badge${state.isProUnlocked ? ' pro-unlocked' : ''}">
            ${state.isProUnlocked ? '⭐ Full Kit Unlocked (Lifetime Access)' : `🎁 Free Trial (First ${APP_CONFIG.FREE_LIMIT} Free per Category)`}
          </span>
          <div class="welcome-util-grid${state.isProUnlocked ? ' single-col' : ''}">
            ${state.isProUnlocked ? '' : `<button type="button" id="welcomeUnlockBtn" class="btn-3d btn-unlock-cta">🔓 Unlock (${APP_CONFIG.PRICE_LABEL})</button>`}
            <button type="button" id="welcomePdfBtn" class="btn-3d btn-pdf-cta">📄 Printable A4 PDF</button>
          </div>
        </div>
      </main>

      <!-- Mobile-only Clickable Creator Credit -->
      <div class="credit-line mobile-only-credit">
        <button type="button" id="welcomeCreditBtn" class="credit-line-btn">Made by Sagar Deve</button>
      </div>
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
  container.querySelector('#modeLearnCard')?.addEventListener('click', () => {
    lastFocusSelector = '#modeLearnCard';
    handlers.onSelectMode('learn');
  });
  container.querySelector('#modeWriteCard')?.addEventListener('click', () => {
    lastFocusSelector = '#modeWriteCard';
    handlers.onSelectMode('write');
  });
  container.querySelectorAll('[data-wlang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-wlang');
      lastFocusSelector = `[data-wlang="${code}"]`;
      handlers.onSelectLang(code);
    });
  });
  container.querySelectorAll('[data-wcat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-wcat');
      lastFocusSelector = `[data-wcat="${cat}"]`;
      handlers.onSelectTab(cat);
    });
  });
  container.querySelector('#startAppBtn')?.addEventListener('click', handlers.onStart);
  container.querySelector('#welcomeUnlockBtn')?.addEventListener('click', handlers.onOpenUnlock);
  container.querySelector('#welcomePdfBtn')?.addEventListener('click', handlers.onOpenPdf);
  container.querySelector('#welcomeStudioBtn')?.addEventListener('click', (e) => handlers.onOpenStudio(e.currentTarget));
  container.querySelector('#welcomeStudioTopBtn')?.addEventListener('click', (e) => handlers.onOpenStudio(e.currentTarget));
  container.querySelector('#welcomeCreditBtn')?.addEventListener('click', handlers.onOpenContact);
  container.querySelector('#welcomeCreditBtnDesktop')?.addEventListener('click', handlers.onOpenContact);
  container.querySelector('[data-action="pdf"]')?.addEventListener('click', handlers.onOpenPdf);
  container.querySelector('[data-action="unlock"]')?.addEventListener('click', handlers.onOpenUnlock);

  // Restore keyboard focus cleanly after state-driven re-renders
  if (lastFocusSelector) {
    const sel = lastFocusSelector;
    lastFocusSelector = null;
    const focusEl = container.querySelector(sel);
    if (focusEl) focusEl.focus({ preventScroll: true });
  }
}
