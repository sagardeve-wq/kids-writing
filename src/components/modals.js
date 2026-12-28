import { APP_CONFIG, CONTACT_INFO } from '../config.js';
import { LANGUAGES } from '../data/languages/index.js';
import { verifyUnlockCode } from '../utils/unlock.js';
import { trackEvent } from '../utils/analytics.js';
import { generateAndPrintWorkbook } from './printWorkbook.js';

let selectedProjectChip = CONTACT_INFO.projectChips[0];

export function copyToClipboard(text, label, showToast) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`${label} copied!`)).catch(() => {});
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(`${label} copied!`);
  } catch (_err) {
    showToast(`Copied: ${text}`);
  }
}

export function openPickerModal(backdrop, { langCfg, tabKey, currentIndex, completedIds, isItemLocked, onPick, onLocked }) {
  const list = langCfg.items[tabKey] || [];
  const tabObj = langCfg.tabs.find((t) => t.key === tabKey);
  const hasVarga = list.some((it) => !!it.varga);

  const renderBtn = (it, idx) => {
    const locked = isItemLocked(idx);
    const done = completedIds.has(it.id);
    const cls = idx === currentIndex ? 'is-current' : locked ? 'is-locked' : done ? 'is-done' : '';
    const sub = it.hint ? `<span class="picker-sub">${it.hint}</span>` : '';
    const badge = locked ? '<span class="picker-lock">🔒</span>' : done ? '<span class="picker-star">⭐</span>' : '';
    return `<button type="button" class="btn-3d picker-item ${cls}" data-pick-idx="${idx}">
      <span class="${langCfg.code === 'ur' ? 'script-ur' : ''}">${it.char}</span>${sub}${badge}
    </button>`;
  };

  let bodyHtml = '';
  if (hasVarga) {
    const groups = [];
    const map = {};
    list.forEach((it, idx) => {
      const g = it.varga || 'Other';
      if (!map[g]) {
        map[g] = [];
        groups.push({ label: g, items: map[g] });
      }
      map[g].push({ it, idx });
    });
    bodyHtml = groups
      .map(
        (grp) => `
      <div class="varga-group">
        <div class="varga-label">${grp.label}</div>
        <div class="picker-grid">${grp.items.map((e) => renderBtn(e.it, e.idx)).join('')}</div>
      </div>`
      )
      .join('');
  } else {
    bodyHtml = `<div class="picker-grid">${list.map((it, idx) => renderBtn(it, idx)).join('')}</div>`;
  }

  backdrop.innerHTML = `
    <div class="picker-card" dir="${langCfg.dir}">
      <div class="picker-header">
        <h2 id="pickerTitle" class="picker-title">${langCfg.name} • ${tabObj ? tabObj.label : tabKey}</h2>
        <button type="button" id="pickerCloseBtn" class="btn-3d picker-close">✕ Close</button>
      </div>
      <div class="picker-body">${bodyHtml}</div>
    </div>
  `;

  backdrop.querySelector('#pickerCloseBtn')?.addEventListener('click', () => backdrop.classList.add('hidden'));
  backdrop.querySelectorAll('[data-pick-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-pick-idx'));
      backdrop.classList.add('hidden');
      if (isItemLocked(idx)) onLocked();
      else onPick(idx);
    });
  });

  backdrop.classList.remove('hidden');
}

export function openContactModal(backdrop, showToast) {
  const chipsHtml = CONTACT_INFO.projectChips
    .map(
      (c) =>
        `<button type="button" class="chip-btn${c === selectedProjectChip ? ' selected' : ''}" data-chip="${c}">${c}</button>`
    )
    .join('');

  backdrop.innerHTML = `
    <div class="pro-modal-card">
      <div class="contact-hero">
        <button type="button" id="contactCloseBtn" class="modal-close-btn" aria-label="Close">✕</button>
        <div class="avatar-badge">${CONTACT_INFO.initials}</div>
        <h2 class="hero-name">${CONTACT_INFO.name}</h2>
        <p class="hero-role">${CONTACT_INFO.role}</p>
      </div>
      <div class="card-body">
        <div class="pitch-box">
          Want a custom kids learning game, school-branded writing app, or modern website? Let's connect!
        </div>
        <div>
          <p class="section-heading">Select Project Interest</p>
          <div class="chips-wrap">${chipsHtml}</div>
        </div>
        <div class="details-card">
          <div class="detail-row">
            <div class="detail-left">
              <div class="detail-icon">📞</div>
              <div>
                <div class="detail-label">Phone / WhatsApp</div>
                <div class="detail-value">${CONTACT_INFO.phoneDisplay}</div>
              </div>
            </div>
            <button type="button" class="copy-btn" id="copyPhoneBtn">Copy</button>
          </div>
          <div class="detail-row">
            <div class="detail-left">
              <div class="detail-icon">✉️</div>
              <div>
                <div class="detail-label">Email</div>
                <div class="detail-value">${CONTACT_INFO.email}</div>
              </div>
            </div>
            <button type="button" class="copy-btn" id="copyEmailBtn">Copy</button>
          </div>
        </div>
        <div class="actions-grid">
          <a id="waActionLink" href="#" target="_blank" rel="noopener noreferrer" class="btn-3d action-btn btn-whatsapp">💬 Message on WhatsApp</a>
          <div class="actions-subrow">
            <a href="tel:+${CONTACT_INFO.phoneRaw}" class="btn-3d action-btn btn-call">📞 Call Now</a>
            <a id="mailActionLink" href="#" class="btn-3d action-btn btn-email">✉️ Send Email</a>
          </div>
        </div>
      </div>
    </div>
  `;

  const syncLinks = () => {
    const msg = `Hi ${CONTACT_INFO.name}, I am interested in: ${selectedProjectChip} (from ${APP_CONFIG.APP_NAME}).`;
    const wa = backdrop.querySelector('#waActionLink');
    const ml = backdrop.querySelector('#mailActionLink');
    if (wa) wa.href = `https://wa.me/${CONTACT_INFO.phoneRaw}?text=${encodeURIComponent(msg)}`;
    if (ml) ml.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(selectedProjectChip + ' Inquiry')}&body=${encodeURIComponent(msg)}`;
  };
  syncLinks();

  backdrop.querySelector('#contactCloseBtn')?.addEventListener('click', () => backdrop.classList.add('hidden'));
  backdrop.querySelector('#copyPhoneBtn')?.addEventListener('click', () => copyToClipboard(CONTACT_INFO.phoneDisplay, 'Phone', showToast));
  backdrop.querySelector('#copyEmailBtn')?.addEventListener('click', () => copyToClipboard(CONTACT_INFO.email, 'Email', showToast));
  backdrop.querySelectorAll('.chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedProjectChip = btn.getAttribute('data-chip') || selectedProjectChip;
      backdrop.querySelectorAll('.chip-btn').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      syncLinks();
    });
  });

  backdrop.classList.remove('hidden');
}

export function openUnlockModal(backdrop, { lang, tab, onUnlocked, onOpenPdf }) {
  backdrop.innerHTML = `
    <div class="pro-modal-card">
      <div class="pro-hero">
        <button type="button" id="unlockCloseBtn" class="modal-close-btn" aria-label="Close">✕</button>
        <div class="pro-hero-badge">⭐ LIFETIME ACCESS • NO SUBSCRIPTION</div>
        <h2>Unlock Full Kit + Printable PDFs (${APP_CONFIG.PRICE_LABEL})</h2>
        <p>All 13 Languages • Letters &amp; Numbers 1–50 • Ad-Free Forever</p>
      </div>
      <div class="pro-body">
        <ul class="benefit-list">
          <li>✅ English + 12 Major Indian Languages (including Urdu RTL)</li>
          <li>✅ Both Learn Mode (Animated Pictures) &amp; Write Mode (Real Rulings)</li>
          <li>✅ Numbers 1–50 with native numerals, digits, words &amp; phonics</li>
          <li>✅ Personalized Child-Name Voice Praise &amp; Full A4 PDF Workbooks</li>
          <li>✅ One-Time Payment — Works Offline Forever on Phone, iPad &amp; PC</li>
        </ul>
        <a id="gumroadCtaLink" href="${APP_CONFIG.GUMROAD_URL}" target="_blank" rel="noopener noreferrer" class="btn-3d gumroad-cta-btn">
          🛒 Get Full Kit (${APP_CONFIG.PRICE_LABEL}) on Gumroad
        </a>
        <button type="button" id="unlockTryPdfBtn" class="btn-3d btn-pdf-cta" style="width:100%;padding:10px;">
          📄 Try Free Sample Printable PDF (First ${APP_CONFIG.FREE_LIMIT})
        </button>
        <div class="code-divider">Already purchased? Enter your Unlock Code:</div>
        <div class="code-row">
          <input id="unlockCodeInput" type="text" maxlength="24" autocomplete="off" placeholder="Enter your unlock code" class="code-input" />
          <button type="button" id="unlockSubmitBtn" class="btn-3d code-submit-btn">🔓 Unlock</button>
        </div>
        <div id="unlockErrorMsg" class="code-error hidden">Invalid code. Please check your Gumroad receipt and try again.</div>
      </div>
    </div>
  `;

  trackEvent('unlock_modal_open', { lang, tab });
  backdrop.querySelector('#unlockCloseBtn')?.addEventListener('click', () => backdrop.classList.add('hidden'));
  backdrop.querySelector('#gumroadCtaLink')?.addEventListener('click', () => trackEvent('gumroad_click', { lang }));
  backdrop.querySelector('#unlockTryPdfBtn')?.addEventListener('click', () => {
    backdrop.classList.add('hidden');
    onOpenPdf();
  });

  const inp = backdrop.querySelector('#unlockCodeInput');
  const err = backdrop.querySelector('#unlockErrorMsg');
  const submit = async () => {
    const ok = await verifyUnlockCode(inp ? inp.value : '');
    if (ok) {
      backdrop.classList.add('hidden');
      onUnlocked('manual_code');
    } else if (err) {
      err.classList.remove('hidden');
    }
  };
  backdrop.querySelector('#unlockSubmitBtn')?.addEventListener('click', submit);
  inp?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submit();
  });

  backdrop.classList.remove('hidden');
}

export function openPdfModal(backdrop, { currentLang, currentTab, isProUnlocked, getChildNameForLang, onRequireUnlock }) {
  let pdfLang = currentLang;
  let pdfCat = currentTab;
  let pdfScope = isProUnlocked ? 'full' : 'free';

  const render = () => {
    const langCfg = LANGUAGES[pdfLang] || LANGUAGES.en;
    if (!langCfg.tabs.some((t) => t.key === pdfCat)) {
      pdfCat = langCfg.tabs[0].key;
    }

    const langOptions = Object.values(LANGUAGES)
      .map((cfg) => `<option value="${cfg.code}"${cfg.code === pdfLang ? ' selected' : ''}>${cfg.name} (${cfg.englishName})</option>`)
      .join('');

    const catPills = langCfg.tabs
      .map(
        (t) =>
          `<button type="button" class="pdf-choice-btn${t.key === pdfCat ? ' active' : ''}" data-pdf-cat="${t.key}">${t.label}</button>`
      )
      .join('');

    backdrop.innerHTML = `
      <div class="pro-modal-card">
        <div class="pro-hero pdf-theme">
          <button type="button" id="pdfCloseBtn" class="modal-close-btn" aria-label="Close">✕</button>
          <div class="pro-hero-badge">🖨️ A4 SINGLE-LINE DOTTED WORKSHEETS</div>
          <h2>Printable PDF Workbook Studio</h2>
          <p>5 large cells per row • Authentic rulings • Save as PDF</p>
        </div>
        <div class="pro-body">
          <div>
            <div class="pdf-label">1. Select Language (${Object.keys(LANGUAGES).length})</div>
            <select id="pdfLangSelect" class="pdf-lang-select">${langOptions}</select>
          </div>
          <div>
            <div class="pdf-label">2. Select Category / Number Set</div>
            <div class="pdf-pill-grid">${catPills}</div>
          </div>
          <div>
            <div class="pdf-label">3. Select Workbook Pages</div>
            <div class="pdf-scope-grid">
              <button type="button" id="pdfScopeFreeBtn" class="pdf-choice-btn${pdfScope === 'free' ? ' active' : ''}">
                🎁 Free Sample<br><span style="font-size:10.5px;opacity:0.8">(First ${APP_CONFIG.FREE_LIMIT} • 1 Page)</span>
              </button>
              <button type="button" id="pdfScopeFullBtn" class="pdf-choice-btn${pdfScope === 'full' ? ' active' : ''}${!isProUnlocked ? ' locked-scope' : ''}">
                ${isProUnlocked ? '⭐ Full Workbook' : '🔒 Full Workbook'}<br><span style="font-size:10.5px;opacity:0.8">(All Pages)</span>
              </button>
            </div>
          </div>
          <button type="button" id="printWorkbookNowBtn" class="btn-3d print-now-btn">🖨️ Print / Save as PDF</button>
        </div>
      </div>
    `;

    backdrop.querySelector('#pdfCloseBtn')?.addEventListener('click', () => backdrop.classList.add('hidden'));
    backdrop.querySelector('#pdfLangSelect')?.addEventListener('change', (e) => {
      pdfLang = e.target.value;
      render();
    });
    backdrop.querySelectorAll('[data-pdf-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pdfCat = btn.getAttribute('data-pdf-cat');
        render();
      });
    });
    backdrop.querySelector('#pdfScopeFreeBtn')?.addEventListener('click', () => {
      pdfScope = 'free';
      render();
    });
    backdrop.querySelector('#pdfScopeFullBtn')?.addEventListener('click', () => {
      if (!isProUnlocked) {
        backdrop.classList.add('hidden');
        onRequireUnlock();
        return;
      }
      pdfScope = 'full';
      render();
    });
    backdrop.querySelector('#printWorkbookNowBtn')?.addEventListener('click', () => {
      generateAndPrintWorkbook({
        langCfg: LANGUAGES[pdfLang],
        catKey: pdfCat,
        scope: pdfScope,
        isProUnlocked,
        childName: getChildNameForLang(pdfLang),
        onAfterClose: () => backdrop.classList.add('hidden')
      });
    });
  };

  render();
  backdrop.classList.remove('hidden');
}
