import { APP_CONFIG, APP_ICON_SVG, CRAYON_COLORS } from './config.js';
import { LANGUAGES } from './data/languages/index.js';
import { loadSavedState, saveState } from './utils/storage.js';
import { trackEvent } from './utils/analytics.js';
import { checkMagicAutoUnlock } from './utils/unlock.js';
import { audioEngine } from './utils/audioEngine.js';
import { ttsEngine } from './utils/ttsEngine.js';
import { renderWelcomeView } from './components/welcomeView.js';
import { LearnStageController } from './components/learnStage.js';
import { WriteNotebookController } from './components/writeNotebook.js';
import { openPickerModal, openContactModal, openUnlockModal, openPdfModal } from './components/modals.js';
import { openStrokeStudioModal } from './components/strokeStudio.js';
import { launchConfetti } from './components/confetti.js';

const saved = loadSavedState();
const state = {
  mode: saved.mode === 'write' ? 'write' : 'learn',
  lang: LANGUAGES[saved.lang] ? saved.lang : 'en',
  tab: '',
  index: 0,
  childNameEn: saved.childNameEn,
  childNameDeva: saved.childNameDeva,
  devaManuallyEdited: false,
  totalStars: saved.totalStars,
  completedIds: saved.completedIds,
  isProUnlocked: saved.isProUnlocked,
  slowMode: saved.slowMode,
  musicOn: saved.musicOn,
  voiceHint: '',
  praiseCounter: 0,
  learnViewCounter: 0,
  inWelcome: true
};

state.tab = LANGUAGES[state.lang].tabs[0].key;

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function getLangCfg(code = state.lang) {
  return LANGUAGES[code] || LANGUAGES.en;
}

function getSpokenEnName() {
  return (state.childNameEn || '').trim() || 'Champ';
}

function getSpokenNativeName(langCode = state.lang) {
  const dv = (state.childNameDeva || '').trim();
  if (dv) return dv;
  if (langCode === 'mr') return 'बाळा';
  if (langCode === 'hi') return 'बेटा';
  return getSpokenEnName();
}

function getDisplayName(langCode = state.lang) {
  if (langCode === 'hi' || langCode === 'mr') return getSpokenNativeName(langCode);
  return getSpokenEnName();
}

function getActiveList() {
  const cfg = getLangCfg();
  return (cfg.items && cfg.items[state.tab]) || [];
}

function getActiveItem() {
  const list = getActiveList();
  return list[state.index] || list[0] || null;
}

function isItemLocked(idx) {
  if (state.isProUnlocked) return false;
  return idx >= APP_CONFIG.FREE_LIMIT;
}

function applyDocumentLocale() {
  const cfg = getLangCfg();
  document.documentElement.lang = cfg.locale || cfg.code;
  document.documentElement.dir = cfg.dir || 'ltr';
  document.documentElement.setAttribute('data-script', cfg.code);
}

function setupPwaIconAndManifest() {
  try {
    const svgBlob = new Blob([APP_ICON_SVG], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement('canvas');
        c.width = 512;
        c.height = 512;
        const g = c.getContext('2d');
        g.drawImage(img, 0, 0, 512, 512);
        const pngDataUrl = c.toDataURL('image/png');
        URL.revokeObjectURL(url);
        const appleLink = document.createElement('link');
        appleLink.rel = 'apple-touch-icon';
        appleLink.href = pngDataUrl;
        document.head.appendChild(appleLink);
      } catch (_err) {}
    };
    img.onerror = () => {
      try { URL.revokeObjectURL(url); } catch (_err) {}
    };
    img.src = url;
  } catch (_err) {}
}

let learnCtrl = null;
let writeCtrl = null;

function handleUnlockSuccess(method) {
  state.isProUnlocked = true;
  saveState(state);
  launchConfetti();
  audioEngine.playFanfare();
  trackEvent('unlock_success', { method });
  showToast('🎉 Full Kit Unlocked! All 10 languages, 1–50 & Printable PDFs are ready.');
  if (state.inWelcome) refreshWelcome();
}

function speakItem(item, { allowPraise = false, onEnd = null } = {}) {
  if (!item) {
    if (onEnd) onEnd();
    return;
  }
  const cfg = getLangCfg();
  let text = state.mode === 'learn' ? (item.ttsText || item.promptSpeech) : item.promptSpeech;
  if (allowPraise && state.mode === 'learn') {
    state.learnViewCounter++;
    if (state.learnViewCounter % 4 === 0 && cfg.learnPraise) {
      text = `${text}. ${cfg.learnPraise(getDisplayName(cfg.code))}`;
    }
  }
  ttsEngine.speak(text, cfg.code, {
    fallbackText: item.fallbackTtsText || item.englishMeaning || '',
    onEnd
  });
}

function speakCueText(cueText, onEnd) {
  const cfg = getLangCfg();
  const cueLang = ['hi', 'mr', 'ur'].includes(cfg.code) ? cfg.code : 'en';
  ttsEngine.speak(cueText, cueLang, {
    fallbackText: cueText,
    onEnd
  });
}

function speakWritePraise(item) {
  const cfg = getLangCfg();
  const nm = getDisplayName(cfg.code);
  const templates = cfg.praiseTemplates || [];
  const fn = templates[state.praiseCounter++ % Math.max(1, templates.length)];
  const msg = fn ? fn(nm, item) : `Great job ${nm}!`;
  ttsEngine.speak(msg, cfg.code, { fallbackText: `Great job ${getSpokenEnName()}!` });
}

function advanceSlideshow() {
  if (!learnCtrl || !learnCtrl.isPlayingSlide || state.mode !== 'learn' || state.inWelcome) return;
  const list = getActiveList();
  if (!list.length) return;
  const nextIdx = (state.index + 1) % list.length;
  if (isItemLocked(nextIdx)) {
    learnCtrl.stopSlideshow();
    renderFooter();
    openUnlock();
    return;
  }
  state.index = nextIdx;
  renderActiveStage(true, true);
}

function openUnlock() {
  learnCtrl?.stopSlideshow();
  ttsEngine.cancel();
  const backdrop = document.getElementById('unlockModalBackdrop');
  if (!backdrop) return;
  openUnlockModal(backdrop, {
    lang: state.lang,
    tab: state.tab,
    onUnlocked: handleUnlockSuccess,
    onOpenPdf: openPdf
  });
}

function openPdf() {
  learnCtrl?.stopSlideshow();
  ttsEngine.cancel();
  const backdrop = document.getElementById('pdfModalBackdrop');
  if (!backdrop) return;
  openPdfModal(backdrop, {
    currentLang: state.lang,
    currentTab: state.tab,
    isProUnlocked: state.isProUnlocked,
    getChildNameForLang: (code) => getDisplayName(code),
    onRequireUnlock: openUnlock
  });
}

function openPicker() {
  const backdrop = document.getElementById('pickerModal');
  if (!backdrop) return;
  openPickerModal(backdrop, {
    langCfg: getLangCfg(),
    tabKey: state.tab,
    currentIndex: state.index,
    completedIds: state.completedIds,
    isItemLocked,
    onPick: (idx) => {
      state.index = idx;
      renderActiveStage(true, false);
    },
    onLocked: openUnlock
  });
}

function openContact() {
  if (!state.inWelcome) return;
  const backdrop = document.getElementById('contactModalBackdrop');
  if (!backdrop) return;
  openContactModal(backdrop, showToast);
}

function switchToWriteSameItem() {
  audioEngine.ensureCtx();
  learnCtrl?.stopSlideshow();
  ttsEngine.cancel();
  state.mode = 'write';
  saveState(state);
  trackEvent('mode_select', { mode: 'write', lang: state.lang });
  renderHeader();
  renderFooter();
  renderActiveStage(true, false);
}

function goPrev() {
  const list = getActiveList();
  if (!list.length) return;
  const nextIdx = (state.index - 1 + list.length) % list.length;
  if (isItemLocked(nextIdx)) {
    openUnlock();
    return;
  }
  state.index = nextIdx;
  renderActiveStage(true, false);
}

function goNext() {
  const list = getActiveList();
  if (!list.length) return;
  const nextIdx = (state.index + 1) % list.length;
  if (isItemLocked(nextIdx)) {
    openUnlock();
    return;
  }
  state.index = nextIdx;
  renderActiveStage(true, false);
}

function renderHeader() {
  const header = document.getElementById('appHeader');
  if (!header) return;
  const cfg = getLangCfg();
  const switchLabel = state.mode === 'learn' ? '✍️ Write' : '👀 Learn';
  const switchCls = state.mode === 'learn' ? 'to-write' : 'to-learn';

  const tabsHtml = cfg.tabs
    .map(
      (t) =>
        `<button type="button" class="btn-3d tab-btn ${t.cls}${t.key === state.tab ? ' pill-active' : ' pill-dim'}" data-tab="${t.key}">${t.label}</button>`
    )
    .join('');

  header.innerHTML = `
    <div class="top-bar">
      <div class="header-left">
        <button type="button" id="homeIconBtn" class="mini-app-icon" title="Back to Setup" aria-label="Back to setup">${APP_ICON_SVG}</button>
        <button type="button" id="modeSwitchBtn" class="btn-3d mode-switch-btn ${switchCls}" title="Switch between Learn and Write Mode">${switchLabel}</button>
        <button type="button" id="headerLangBtn" class="btn-3d lang-chip-btn" title="Change Language">${cfg.name}</button>
      </div>
      <div class="util-group">
        <button type="button" id="namePillBtn" class="btn-3d name-pill" title="Edit child's name">
          <span>👧</span>
          <span class="name-pill-text">${getDisplayName(cfg.code)}</span>
        </button>
        <button type="button" id="musicBtn" class="btn-3d icon-btn ${state.musicOn ? 'btn-music-on' : 'btn-music-off'}" title="Toggle Music" aria-label="Toggle music">${state.musicOn ? '🎵' : '🔇'}</button>
        <button type="button" id="pickerBtn" class="btn-3d icon-btn btn-grid" title="Pick Letter or Number" aria-label="Open grid picker">📋</button>
        <div class="star-badge" aria-label="Stars earned"><span>⭐</span><span id="starCount">${state.totalStars}</span></div>
      </div>
    </div>
    <div class="tab-bar" role="tablist">${tabsHtml}</div>
    ${state.voiceHint ? `<div class="voice-hint-bar" role="status">${state.voiceHint}</div>` : ''}
  `;

  header.querySelector('#homeIconBtn')?.addEventListener('click', showWelcome);
  header.querySelector('#headerLangBtn')?.addEventListener('click', showWelcome);
  header.querySelector('#namePillBtn')?.addEventListener('click', showWelcome);
  header.querySelector('#modeSwitchBtn')?.addEventListener('click', () => {
    audioEngine.ensureCtx();
    learnCtrl?.stopSlideshow();
    ttsEngine.cancel();
    state.mode = state.mode === 'learn' ? 'write' : 'learn';
    saveState(state);
    trackEvent('mode_select', { mode: state.mode, lang: state.lang });
    renderHeader();
    renderFooter();
    renderActiveStage(true, false);
  });
  header.querySelector('#musicBtn')?.addEventListener('click', () => {
    audioEngine.ensureCtx();
    state.musicOn = !state.musicOn;
    audioEngine.setMusicEnabled(state.musicOn);
    saveState(state);
    renderHeader();
  });
  header.querySelector('#pickerBtn')?.addEventListener('click', openPicker);
  header.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      audioEngine.ensureCtx();
      learnCtrl?.stopSlideshow();
      ttsEngine.cancel();
      state.tab = btn.getAttribute('data-tab');
      state.index = 0;
      renderHeader();
      renderActiveStage(true, false);
    });
  });
}

function renderFooter() {
  const footer = document.getElementById('appFooter');
  if (!footer) return;

  if (state.mode === 'learn') {
    const playing = !!(learnCtrl && learnCtrl.isPlayingSlide);
    const viewMode = learnCtrl ? learnCtrl.learnViewMode : 'both';
    footer.innerHTML = `
      <div class="learn-sub-row">
        <div class="speed-toggle" role="group" aria-label="Learn view filter">
          <button type="button" class="speed-btn${viewMode === 'both' ? ' active' : ''}" data-lvm="both">Both</button>
          <button type="button" class="speed-btn${viewMode === 'picture' ? ' active' : ''}" data-lvm="picture">Picture</button>
          <button type="button" class="speed-btn${viewMode === 'movie' ? ' active' : ''}" data-lvm="movie">Movie</button>
        </div>
        <div class="speed-toggle" role="group" aria-label="Speech and pencil speed">
          <button type="button" id="speedNormalBtn" class="speed-btn${!state.slowMode ? ' active' : ''}">Normal</button>
          <button type="button" id="speedSlowBtn" class="speed-btn${state.slowMode ? ' active' : ''}">Slow 🐢</button>
        </div>
      </div>
      <div class="learn-controls-row five-cols">
        <button type="button" id="learnPrevBtn" class="btn-3d nav-btn nav-prev">◀ Prev</button>
        <button type="button" id="learnPlayBtn" class="btn-3d nav-btn btn-play-slide${playing ? ' playing' : ''}">${playing ? '⏸ Pause' : '▶ Auto'}</button>
        <button type="button" id="learnWatchBtn" class="btn-3d nav-btn nav-demo">🔄 Stroke</button>
        <button type="button" id="learnRepeatBtn" class="btn-3d nav-btn btn-repeat">🔊 Voice</button>
        <button type="button" id="learnNextBtn" class="btn-3d nav-btn nav-next">Next ▶</button>
      </div>
      <div class="credit-line-static">Made by Sagar Deve</div>
    `;

    footer.querySelectorAll('[data-lvm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const vm = btn.getAttribute('data-lvm');
        learnCtrl?.setViewMode(vm);
        learnCtrl?.stopSlideshow();
        renderActiveStage(true, false);
      });
    });
    footer.querySelector('#speedNormalBtn')?.addEventListener('click', () => {
      state.slowMode = false;
      ttsEngine.setSlowMode(false);
      saveState(state);
      renderFooter();
    });
    footer.querySelector('#speedSlowBtn')?.addEventListener('click', () => {
      state.slowMode = true;
      ttsEngine.setSlowMode(true);
      saveState(state);
      renderFooter();
    });
    footer.querySelector('#learnPrevBtn')?.addEventListener('click', () => {
      audioEngine.ensureCtx();
      learnCtrl?.stopSlideshow();
      goPrev();
    });
    footer.querySelector('#learnNextBtn')?.addEventListener('click', () => {
      audioEngine.ensureCtx();
      learnCtrl?.stopSlideshow();
      goNext();
    });
    footer.querySelector('#learnWatchBtn')?.addEventListener('click', () => {
      audioEngine.ensureCtx();
      learnCtrl?.stopSlideshow();
      renderFooter();
      learnCtrl?.runMemorySequence({
        slowMode: state.slowMode,
        childName: getDisplayName(state.lang),
        autoAdvance: false
      });
    });
    footer.querySelector('#learnRepeatBtn')?.addEventListener('click', () => {
      audioEngine.ensureCtx();
      speakItem(getActiveItem());
    });
    footer.querySelector('#learnPlayBtn')?.addEventListener('click', () => {
      audioEngine.ensureCtx();
      if (!learnCtrl) return;
      if (learnCtrl.isPlayingSlide) {
        learnCtrl.stopSlideshow();
        ttsEngine.cancel();
        renderFooter();
      } else {
        learnCtrl.isPlayingSlide = true;
        renderFooter();
        learnCtrl.runMemorySequence({
          slowMode: state.slowMode,
          childName: getDisplayName(state.lang),
          autoAdvance: true,
          onSlideshowComplete: advanceSlideshow
        });
      }
    });
    return;
  }

  // Write Mode Footer
  const activeColor = writeCtrl ? writeCtrl.currentColor : '#ef4444';
  const guideStyle = writeCtrl ? writeCtrl.guideStyle : 'dotted';
  const swatches = CRAYON_COLORS.map((c) => {
    const isRainbow = c.value === 'rainbow';
    return `<button type="button" class="crayon-btn${isRainbow ? ' rainbow-swatch' : ''}${activeColor === c.value ? ' active' : ''}" data-color="${c.value}" ${isRainbow ? '' : `style="background:${c.value}"`} aria-label="${c.label}"></button>`;
  }).join('');

  footer.innerHTML = `
    <div class="crayon-row">
      <div class="crayon-list">${swatches}</div>
      <button type="button" id="guideModeBtn" class="btn-3d guide-toggle-btn">${guideStyle === 'dotted' ? 'Dotted' : 'Light'}</button>
    </div>
    <div class="nav-row">
      <button type="button" id="writePrevBtn" class="btn-3d nav-btn nav-prev">◀ Prev</button>
      <button type="button" id="writeDemoBtn" class="btn-3d nav-btn nav-demo">✍️ Demo</button>
      <button type="button" id="writeClearBtn" class="btn-3d nav-btn nav-clear">↺ Clear</button>
      <button type="button" id="writeNextBtn" class="btn-3d nav-btn nav-next">Next ▶</button>
    </div>
    <div class="credit-line-static">Made by Sagar Deve</div>
  `;

  footer.querySelectorAll('.crayon-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const col = btn.getAttribute('data-color');
      writeCtrl?.setColor(col);
      footer.querySelectorAll('.crayon-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
  footer.querySelector('#guideModeBtn')?.addEventListener('click', (e) => {
    const mode = writeCtrl?.toggleGuideStyle();
    e.currentTarget.textContent = mode === 'dotted' ? 'Dotted' : 'Light';
  });
  footer.querySelector('#writePrevBtn')?.addEventListener('click', () => {
    audioEngine.ensureCtx();
    goPrev();
  });
  footer.querySelector('#writeNextBtn')?.addEventListener('click', () => {
    audioEngine.ensureCtx();
    goNext();
  });
  footer.querySelector('#writeClearBtn')?.addEventListener('click', () => {
    audioEngine.ensureCtx();
    writeCtrl?.resetCurrent();
  });
  footer.querySelector('#writeDemoBtn')?.addEventListener('click', () => {
    audioEngine.ensureCtx();
    writeCtrl?.playDemo();
  });
}

function renderActiveStage(shouldStart = true, fromSlideshow = false) {
  applyDocumentLocale();
  const cfg = getLangCfg();
  const list = getActiveList();
  if (state.index >= list.length) state.index = 0;
  const item = getActiveItem();
  if (!item) return;

  const learnSection = document.getElementById('learnStageView');
  const writeSection = document.getElementById('writeNotebookView');

  if (state.mode === 'learn') {
    writeCtrl?.stopDemo();
    writeSection?.classList.add('hidden');
    learnSection?.classList.remove('hidden');
    learnCtrl?.render(item, cfg, state.tab, state.index, list.length);
    renderFooter();
    trackEvent('learn_item_view', { lang: cfg.code, tab: state.tab, id: item.id });
    if (shouldStart) {
      learnCtrl?.runMemorySequence({
        slowMode: state.slowMode,
        childName: getDisplayName(cfg.code),
        autoAdvance: fromSlideshow,
        onSlideshowComplete: advanceSlideshow
      });
    }
  } else {
    learnCtrl?.destroy();
    learnSection?.classList.add('hidden');
    writeSection?.classList.remove('hidden');
    writeCtrl?.loadItem(item, cfg, state.tab);
    if (shouldStart) {
      speakItem(item);
    }
  }
}

function showWelcome() {
  state.inWelcome = true;
  learnCtrl?.destroy();
  writeCtrl?.stopDemo();
  ttsEngine.cancel();
  document.getElementById('appRoot')?.classList.add('hidden');
  document.getElementById('welcomeOverlay')?.classList.remove('hidden');
  refreshWelcome();
}

function enterApp() {
  state.inWelcome = false;
  document.getElementById('welcomeOverlay')?.classList.add('hidden');
  document.getElementById('appRoot')?.classList.remove('hidden');
  audioEngine.ensureCtx();
  audioEngine.setMusicEnabled(state.musicOn);
  applyDocumentLocale();
  renderHeader();
  renderFooter();
  renderActiveStage(true, false);
  trackEvent('start_game', { mode: state.mode, lang: state.lang, tab: state.tab });
}

function refreshWelcome() {
  const container = document.getElementById('welcomeOverlay');
  if (!container) return;
  applyDocumentLocale();

  renderWelcomeView(container, state, {
    onNameChange: () => saveState(state),
    onVoiceTest: () => {
      audioEngine.ensureCtx();
      const cfg = getLangCfg();
      const nm = getDisplayName(cfg.code);
      ttsEngine.speak(cfg.voiceTestPhrase(nm), cfg.code, {
        fallbackText: `Great job ${getSpokenEnName()}! Let us learn ${cfg.englishName}!`
      });
    },
    onSelectMode: (mode) => {
      state.mode = mode;
      saveState(state);
      trackEvent('mode_select', { mode, lang: state.lang });
      refreshWelcome();
    },
    onSelectLang: (langCode) => {
      if (!LANGUAGES[langCode]) return;
      state.lang = langCode;
      state.tab = LANGUAGES[langCode].tabs[0].key;
      state.index = 0;
      saveState(state);
      trackEvent('language_change', { lang: langCode });
      refreshWelcome();
    },
    onSelectTab: (tabKey) => {
      state.tab = tabKey;
      state.index = 0;
      refreshWelcome();
    },
    onStart: enterApp,
    onOpenUnlock: openUnlock,
    onOpenPdf: openPdf,
    onOpenStudio: openStudio,
    onOpenContact: openContact
  });
}

let lastStudioOpenerId = null;

function closeStudio({ restoreFocus = true } = {}) {
  const backdrop = document.getElementById('studioModalBackdrop');
  if (!backdrop || backdrop.classList.contains('hidden')) return;
  if (typeof backdrop.__studioStopPreview === 'function') {
    backdrop.__studioStopPreview();
  }
  backdrop.classList.add('hidden');
  if (state.inWelcome) refreshWelcome();
  else renderActiveStage(false, false);

  const openerId = lastStudioOpenerId;
  lastStudioOpenerId = null;
  if (restoreFocus && openerId) {
    document.getElementById(openerId)?.focus({ preventScroll: true });
  }
}

function openStudio(triggerEl) {
  learnCtrl?.stopSlideshow();
  ttsEngine.cancel();
  const backdrop = document.getElementById('studioModalBackdrop');
  if (!backdrop) return;
  const activeEl = triggerEl || document.activeElement;
  lastStudioOpenerId = activeEl && activeEl.id ? activeEl.id : null;

  openStrokeStudioModal(backdrop, {
    initialLang: state.lang,
    initialTab: state.tab,
    showToast,
    onChanged: () => {
      if (state.inWelcome) refreshWelcome();
      else renderActiveStage(false, false);
    },
    onClose: () => closeStudio({ restoreFocus: true }),
    onPracticeChar: ({ lang, tab, ch }) => {
      if (!LANGUAGES[lang]) return;
      const cfg = LANGUAGES[lang];
      let targetTab = tab;
      let targetIdx = 0;

      if (tab === 'digits') {
        targetTab = 'n1_10';
        const list = cfg.items.n1_10 || [];
        const exactIdx = list.findIndex((it) => it.char === ch);
        if (exactIdx >= 0) {
          targetIdx = exactIdx;
        } else {
          // Digit 0 appears inside 10, 20, 30, 40, 50
          targetIdx = Math.max(0, list.findIndex((it) => it.num === 10));
        }
      } else {
        const list = cfg.items[targetTab] || [];
        targetIdx = Math.max(0, list.findIndex((it) => it.char === ch));
      }

      state.lang = lang;
      state.tab = targetTab;
      if (isItemLocked(targetIdx)) {
        state.index = 0;
        saveState(state);
        closeStudio({ restoreFocus: false });
        showToast(`Saved ${ch}! Unlock Full Kit to practice it.`);
        openUnlock();
        return;
      }

      state.index = targetIdx;
      saveState(state);
      lastStudioOpenerId = null;
      if (typeof backdrop.__studioStopPreview === 'function') backdrop.__studioStopPreview();
      backdrop.classList.add('hidden');
      enterApp();
    }
  });
}

function initApp() {
  setupPwaIconAndManifest();
  ttsEngine.setSlowMode(state.slowMode);
  ttsEngine.setHintListener((hint) => {
    if (state.voiceHint === hint) return;
    state.voiceHint = hint;
    if (!state.inWelcome) renderHeader();
  });

  const learnEl = document.getElementById('learnStageView');
  const writeEl = document.getElementById('writeNotebookView');

  learnCtrl = new LearnStageController(learnEl, {
    speakItem: (item, onEnd) => speakItem(item, { allowPraise: true, onEnd }),
    speakCue: (cueText, onEnd) => speakCueText(cueText, onEnd),
    onReplayMemory: () => {
      learnCtrl?.stopSlideshow();
      renderFooter();
      learnCtrl?.runMemorySequence({
        slowMode: state.slowMode,
        childName: getDisplayName(state.lang),
        autoAdvance: false
      });
    },
    onSwitchToWrite: switchToWriteSameItem
  });

  writeCtrl = new WriteNotebookController(writeEl, {
    onSpeak: () => speakItem(getActiveItem()),
    onNext: goNext,
    onLetterComplete: (item) => {
      if (item && !state.completedIds.has(item.id)) {
        state.completedIds.add(item.id);
        state.totalStars++;
        saveState(state);
        const starEl = document.getElementById('starCount');
        if (starEl) starEl.textContent = String(state.totalStars);
      }
      trackEvent('letter_complete', { lang: state.lang, tab: state.tab, id: item?.id });
      audioEngine.playFanfare();
      launchConfetti();
      if (item) speakWritePraise(item);
      return getDisplayName(state.lang);
    }
  });

  ['pickerModal', 'contactModalBackdrop', 'unlockModalBackdrop', 'pdfModalBackdrop', 'studioModalBackdrop'].forEach((id) => {
    const el = document.getElementById(id);
    el?.addEventListener('click', (e) => {
      if (e.target === el) {
        if (id === 'studioModalBackdrop') closeStudio({ restoreFocus: true });
        else el.classList.add('hidden');
      }
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      ['pickerModal', 'contactModalBackdrop', 'unlockModalBackdrop', 'pdfModalBackdrop'].forEach((id) => {
        document.getElementById(id)?.classList.add('hidden');
      });
      closeStudio({ restoreFocus: true });
    }
  });

  checkMagicAutoUnlock(handleUnlockSuccess);
  refreshWelcome();

  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('studio') === '1' || window.location.hash === '#studio') {
      openStudio();
    }
  } catch (_err) {}
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
