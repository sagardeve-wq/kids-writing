import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGUAGES, POPULAR_LANG_CODES, MORE_LANG_CODES } from '../src/data/languages/index.js';
import { APP_CONFIG } from '../src/config.js';
import { encodeUnlockDigest, verifyUnlockCode } from '../src/utils/unlock.js';
import { buildPixelStrokesForItem, TraceSession, getNextUnhitIndex } from '../src/utils/tracingEngine.js';
import { getRawStrokesForChar } from '../src/components/printWorkbook.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const VIEWPORTS = [
  { name: '320x300', w: 320, h: 300 },
  { name: '360x460', w: 360, h: 460 },
  { name: '720x460', w: 720, h: 460 }
];

let failures = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failures++;
  }
}

console.log('=== 1. Strictly 10-Language Scope & Removed-Language Ban Check ===');
const expectedLangs = ['en','hi','mr','te','ta','pa','gu','ml','ur','bn'];
assert(JSON.stringify(Object.keys(LANGUAGES)) === JSON.stringify(expectedLangs), `Expected strictly [${expectedLangs.join(',')}], got [${Object.keys(LANGUAGES).join(',')}]`);
assert(JSON.stringify(POPULAR_LANG_CODES) === JSON.stringify(['en','hi','mr','te','ta','pa','gu']), 'POPULAR_LANG_CODES mismatch');
assert(JSON.stringify(MORE_LANG_CODES) === JSON.stringify(['ml','ur','bn']), 'MORE_LANG_CODES mismatch');

for (const dropped of ['kn.js', 'or.js', 'as.js']) {
  assert(!fs.existsSync(path.join(rootDir, 'src/data/languages', dropped)), `Dropped file still exists: ${dropped}`);
}

const BANNED_PATTERNS = [
  /kannada/i, /\bodia\b/i, /\boriya\b/i, /assamese/i,
  /KN_DIGITS/, /OR_DIGITS/, /ಕನ್ನಡ/, /ଓଡ଼ିଆ/, /অসমীয়া/,
  /Noto\+Sans\+Kannada/, /Noto\+Sans\+Oriya/,
  /\b(kn|or|as)-IN\b/i
];
function scanBanned(targetPath) {
  if (!fs.existsSync(targetPath)) return;
  const stat = fs.statSync(targetPath);
  if (stat.isDirectory()) {
    for (const e of fs.readdirSync(targetPath)) scanBanned(path.join(targetPath, e));
    return;
  }
  if (!/\.(js|mjs|html|css|json|md|webmanifest)$/i.test(targetPath)) return;
  if (path.basename(targetPath) === 'verify.mjs') return;
  const text = fs.readFileSync(targetPath, 'utf8');
  for (const re of BANNED_PATTERNS) {
    assert(!re.test(text), `Removed language reference (${re}) found in ${path.relative(rootDir, targetPath)}`);
  }
}
scanBanned(path.join(rootDir, 'src'));
scanBanned(path.join(rootDir, 'public'));
scanBanned(path.join(rootDir, 'index.html'));
scanBanned(path.join(rootDir, 'package.json'));
scanBanned(path.join(rootDir, 'README.md'));
console.log('Dropped-language ban scan complete (kn, or, as).');

console.log('=== 2. Schema, Stroke Cues & Mnemonic Integrity Check ===');
const scriptReport = [];
for (const code of expectedLangs) {
  const cfg = LANGUAGES[code];
  const uniqueItems = new Map();
  const uniqueNums = new Set();
  let bezierCount = 0;
  let fallbackCount = 0;

  assert(cfg.items.n1_5 && cfg.items.n1_5.length === 5, `${code}: n1_5 mini-starter must have 5 items`);

  for (const tab of cfg.tabs) {
    const list = cfg.items[tab.key];
    assert(Array.isArray(list) && list.length > 0, `${code}.${tab.key} is empty`);
    for (const item of list) {
      assert(!!item.id, `${code}.${tab.key} missing id`);
      assert(!!item.char, `${item.id} missing char`);
      assert(!!item.group, `${item.id} missing group`);
      assert(!!item.category, `${item.id} missing category`);
      assert(!!item.word, `${item.id} missing word`);
      assert(!!item.englishMeaning, `${item.id} missing englishMeaning`);
      assert(!!item.phonetic, `${item.id} missing phonetic`);
      assert(!!item.ttsText, `${item.id} missing ttsText`);
      assert(Array.isArray(item.strokeCues) && item.strokeCues.length > 0, `${item.id} missing rhythmic strokeCues`);
      assert(item.guideType === 'bezier' || item.guideType === 'glyph-fallback', `${item.id} invalid guideType`);

      if (!uniqueItems.has(item.id)) {
        uniqueItems.set(item.id, item);
        if (item.guideType === 'bezier') bezierCount++;
        else fallbackCount++;
      }
      if (item.num) {
        uniqueNums.add(item.num);
        assert(item.guideType === 'bezier', `Number item ${item.id} must use hand-authored bezier strokes`);
        assert(!!item.intlDigit && String(item.num) === item.intlDigit, `${item.id} intlDigit mismatch`);
        assert(!!item.mnemonicShapeId && !!item.mnemonicTip, `${item.id} missing mnemonic shape/tip`);
      }
    }
  }
  assert(uniqueNums.size === 50, `${code}: expected 50 unique numbers (1–50), got ${uniqueNums.size}`);
  assert(fallbackCount === 0, `${code}: expected 0 glyph-fallback items, got ${fallbackCount}`);
  scriptReport.push({ code, name: cfg.englishName, dir: cfg.dir, uniqueItems: uniqueItems.size, bezierCount, fallbackCount });
}

// Marathi exact conventions from index_4.html
const mr = LANGUAGES.mr;
assert(mr.items.swar[mr.items.swar.length - 1].char === 'ऋ', 'Marathi Swar must end with ऋ');
const mrWords = new Map(mr.items.vyanjan.map((x) => [x.char, x.word]));
assert(mrWords.get('ख') === 'खरबूज', 'Marathi ख must be खरबूज');
assert(mrWords.get('घ') === 'घड्याळ', 'Marathi घ must be घड्याळ');
assert(mrWords.get('त') === 'तलवार', 'Marathi त must be तलवार');
assert(mrWords.get('ळ') === 'बाळ', 'Marathi ळ must be बाळ');
assert(mrWords.has('क्ष') && mrWords.has('ज्ञ'), 'Marathi must include क्ष and ज्ञ');
assert(LANGUAGES.ur.dir === 'rtl', 'Urdu must be full RTL');

// Natural human handwriting assertions (Zaner-Bloser / D'Nealian / Balbharti / Naskh / 6 Indic scripts)
assert(LANGUAGES.en.strokeMaps.ABC.W.length === 1, 'Capital W should be 1 continuous stroke');
assert(LANGUAGES.en.strokeMaps.ABC.M.length === 2, 'Capital M should be 2 natural strokes');
assert(LANGUAGES.en.strokeMaps.ABC.N.length === 2, 'Capital N should be 2 natural strokes');
assert(LANGUAGES.en.strokeMaps.ABC.B.length === 2, 'Capital B should be 2 natural strokes');
assert(LANGUAGES.en.strokeMaps.abc.b.length === 1, 'Lowercase b should be 1 continuous stroke');
assert(LANGUAGES.en.strokeMaps.abc.d.length === 1, 'Lowercase d should be 1 continuous stroke');
assert(LANGUAGES.en.strokeMaps.abc.m.length === 1, 'Lowercase m should be 1 continuous stroke');
assert(LANGUAGES.en.strokeMaps.abc.n.length === 1, 'Lowercase n should be 1 continuous stroke');
assert(LANGUAGES.en.strokeMaps.abc.u.length === 1, 'Lowercase u should be 1 continuous stroke');
assert(LANGUAGES.en.strokeMaps.digits['9'].length === 1, 'Digit 9 should be 1 continuous balloon+stick stroke');
assert(LANGUAGES.en.strokeMaps.digits['8'][0].startsWith('M 54 20'), 'Digit 8 should start at top-center S-curve');
// Devanagari left-to-right: vertical bar (L x 76) after left curve, shirorekha LAST
for (const ch of ['त', 'न', 'ल', 'व', 'ब', 'त्र', 'ज्ञ']) {
  const s = LANGUAGES.hi.strokeMaps.letters[ch];
  assert(s[0].indexOf('28 L') === -1 || ch === 'म', `Devanagari ${ch} should draw left body before standing bar`);
  assert(s[s.length - 1].includes('28 L') && s[s.length - 1].endsWith('28'), `Devanagari ${ch} must draw shirorekha roof LAST`);
}
// Gujarati: NO shirorekha roof bars anywhere
for (const [ch, strokes] of Object.entries(LANGUAGES.gu.strokeMaps.letters)) {
  assert(!strokes.some((d) => d === 'M 18 28 L 82 28'), `Gujarati ${ch} must not have a shirorekha top bar`);
}
assert(LANGUAGES.gu.strokeMaps.letters['અં'].slice(-1)[0].startsWith('DOT'), 'Gujarati અં dot must be last');
// Punjabi / Gurmukhi: top bar last on closed letters, open-top respected
for (const ch of ['ਕ', 'ਗ', 'ਚ', 'ਜ', 'ਟ', 'ਤ', 'ਦ', 'ਨ', 'ਬ', 'ਰ', 'ਲ', 'ਵ', 'ਸ', 'ਹ']) {
  const s = LANGUAGES.pa.strokeMaps.letters[ch];
  assert(s[s.length - 1] === 'M 18 28 L 82 28', `Punjabi ${ch} must draw top bar (ਲਕੀਰ) LAST`);
}
for (const ch of ['ੳ', 'ਅ', 'ਖ', 'ਘ', 'ਪ', 'ਮ']) {
  const s = LANGUAGES.pa.strokeMaps.letters[ch];
  assert(!s.some((d) => d === 'M 18 28 L 82 28'), `Punjabi ${ch} should remain open-top without full top bar`);
}
// Bengali: matra last on full-matra letters, open-top respected, nukta dots last
for (const ch of ['অ', 'ক', 'ঘ', 'চ', 'ত', 'দ', 'ন', 'ব', 'ম', 'য', 'ল', 'স', 'হ']) {
  const s = LANGUAGES.bn.strokeMaps.letters[ch];
  assert(s[s.length - 1] === 'M 18 28 L 82 28', `Bengali ${ch} must draw matra top bar LAST`);
}
for (const ch of ['ঋ', 'এ', 'ঐ', 'ও', 'ঔ', 'ঙ', 'ঞ']) {
  const s = LANGUAGES.bn.strokeMaps.letters[ch];
  assert(!s.some((d) => d.includes('28 L') && d.endsWith('28')), `Bengali ${ch} should not have a matra bar`);
}
for (const ch of ['র', 'ড়', 'ঢ়', 'য়']) {
  const s = LANGUAGES.bn.strokeMaps.letters[ch];
  assert(s[s.length - 1].startsWith('DOT'), `Bengali ${ch} must draw nukta dot LAST`);
}
// Telugu: talakattu tick last where traditional, omitted on ఖ, జ, ఞ, ట, ణ, బ, ల, ళ
for (const ch of ['క', 'గ', 'చ', 'త', 'ద', 'న', 'ప', 'మ', 'ర', 'వ']) {
  const s = LANGUAGES.te.strokeMaps.letters[ch];
  assert(s[s.length - 1].startsWith('M 34 26') || s[s.length - 1].startsWith('M 28 28'), `Telugu ${ch} must draw talakattu LAST`);
}
for (const ch of ['ఖ', 'జ', 'ఞ', 'ట', 'ణ', 'బ', 'ల', 'ళ']) {
  const s = LANGUAGES.te.strokeMaps.letters[ch];
  assert(!s.some((d) => d.startsWith('M 34 26') || d.startsWith('M 28 28')), `Telugu ${ch} should omit talakattu`);
}
// Tamil: aytham is 3 crisp dots, ட/ப fluid single stroke
assert(LANGUAGES.ta.strokeMaps.letters['ஃ'].length === 3 && LANGUAGES.ta.strokeMaps.letters['ஃ'].every((d) => d.startsWith('DOT')), 'Tamil ஃ must be 3 dots');
assert(LANGUAGES.ta.strokeMaps.letters['ட'].length === 1 && LANGUAGES.ta.strokeMaps.letters['ப'].length === 1, 'Tamil ட and ப should be 1 continuous stroke');
// Malayalam: iconic single-stroke rounded loops
assert(LANGUAGES.ml.strokeMaps.letters['ക'].length === 1 && LANGUAGES.ml.strokeMaps.letters['ഠ'].length === 1, 'Malayalam ക and ഠ should be 1 continuous stroke');
assert(LANGUAGES.ur.strokeMaps.letters['آ'][0] === 'M 50 30 L 50 78', 'Urdu آ must draw Alif stick before madda wave');
assert(LANGUAGES.ur.strokeMaps.letters['آ'][1].startsWith('M 68 18'), 'Urdu آ madda must flow right-to-left');

console.table(scriptReport);

console.log('=== 3. Unlock Security Audit (Zero Plaintext Codes) ===');
function decodeDigest(hex) {
  let out = '';
  for (let i = 0; i < hex.length; i += 2) {
    out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ 0x5A);
  }
  return out;
}
const decodedSecrets = APP_CONFIG.UNLOCK_DIGESTS.map(decodeDigest);
assert(decodedSecrets.length >= 5, 'Expected existing UNLOCK_DIGESTS preserved');
assert((await verifyUnlockCode(decodedSecrets[0])) === true, 'Valid Gumroad digest failed');
assert((await verifyUnlockCode('WRONG-CODE-999')) === false, 'Invalid unlock code passed');
assert(encodeUnlockDigest(decodedSecrets[0]) === APP_CONFIG.UNLOCK_DIGESTS[0], 'Digest round-trip failed');

let secretLeaks = 0;
function scanSecrets(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) scanSecrets(p);
    else if (/\.(js|mjs|html|css|json)$/i.test(entry.name)) {
      const content = fs.readFileSync(p, 'utf8').toUpperCase();
      for (const secret of decodedSecrets) {
        const re = new RegExp(`(?<![A-Z0-9])${secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Z0-9])`);
        if (re.test(content)) {
          secretLeaks++;
          assert(false, `Plaintext unlock code leaked in ${p}`);
        }
      }
    }
  }
}
scanSecrets(path.join(rootDir, 'src'));
const indexUpper = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8').toUpperCase();
for (const secret of decodedSecrets) {
  const re = new RegExp(`(?<![A-Z0-9])${secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Z0-9])`);
  if (re.test(indexUpper)) {
    secretLeaks++;
    assert(false, 'Plaintext unlock code leaked in index.html');
  }
}
if (secretLeaks === 0) console.log('Security scan passed: 0 standalone plaintext unlock codes found.');

console.log('=== 4. Strict Sequential Tracing Simulation (Every Stroke x 3 Viewports) ===');
let totalStrokeChecks = 0;
let totalItemsChecked = 0;

for (const vp of VIEWPORTS) {
  for (const code of expectedLangs) {
    const cfg = LANGUAGES[code];
    for (const tab of cfg.tabs) {
      if (tab.key === 'n1_5') continue; // Shares exact item objects with n1_10
      for (const item of cfg.items[tab.key]) {
        totalItemsChecked++;
        const strokes = buildPixelStrokesForItem({
          item,
          lang: cfg.code,
          tab: tab.key,
          rulingType: cfg.rulingType,
          canvasW: vp.w,
          canvasH: vp.h,
          getCharStrokes: (ch, _l, t, it) => getRawStrokesForChar(ch, cfg, t, it)
        });
        assert(strokes.length > 0, `${item.id} @ ${vp.name}: generated 0 strokes`);

        const session = new TraceSession(
          strokes.map((s) => ({
            ...s,
            hitFlags: new Array(s.dots.length).fill(false),
            completed: false,
            dragDist: 0
          })),
          vp.w,
          vp.h
        );

        for (let sIdx = 0; sIdx < session.strokes.length; sIdx++) {
          totalStrokeChecks++;
          const st = session.strokes[sIdx];
          if (!st.isDot) {
            assert(st.dots.length >= 6, `${item.id} @ ${vp.name} s${sIdx}: < 6 dots`);
            const downRes = session.pointerDown(st.dots[0], 1);
            assert(downRes.event === 'armed', `${item.id} @ ${vp.name} s${sIdx}: start tap failed to arm`);
            session.pointerUp(1);
            assert(!st.completed, `${item.id} @ ${vp.name} s${sIdx}: single tap auto-completed`);

            const nextPt = st.dots[getNextUnhitIndex(st)];
            assert(session.pointerDown({ x: nextPt.x + 120, y: nextPt.y + 120 }, 1).event === 'wrong_start', `${item.id} distant tap armed`);
            session.pointerUp(1);

            const resumeIdx = getNextUnhitIndex(st);
            session.pointerDown(st.dots[resumeIdx], 2);
            const midStop = Math.floor(st.dots.length * 0.5);
            for (let d = resumeIdx + 1; d <= midStop; d++) session.pointerMove(st.dots[d], 2);
            if (!st.completed && midStop < st.dots.length - 2) {
              session.pointerUp(2);
              const r2 = getNextUnhitIndex(st);
              assert(session.pointerDown(st.dots[r2], 3).event === 'armed', `${item.id} mid-stroke resume failed`);
              for (let d = r2 + 1; d < st.dots.length; d++) {
                const res = session.pointerMove(st.dots[d], 3);
                if (res.event === 'stroke_complete' || res.event === 'letter_complete') break;
              }
            } else if (!st.completed) {
              for (let d = midStop + 1; d < st.dots.length; d++) {
                const res = session.pointerMove(st.dots[d], 2);
                if (res.event === 'stroke_complete' || res.event === 'letter_complete') break;
              }
            }
          } else {
            const res = session.pointerDown(st.dots[0], 1);
            assert(res.event === 'stroke_complete' || res.event === 'letter_complete', `${item.id} dot tap failed`);
          }
          assert(st.completed === true, `${item.id} @ ${vp.name} s${sIdx}: full drag failed`);
          assert(!session.strokeArmed && !session.isDrawing, `${item.id} lift-between-strokes gate failed`);
        }
        assert(session.isLetterComplete === true, `${item.id} @ ${vp.name}: letter incomplete`);
      }
    }
  }
}

console.log(`Simulation complete: ${totalItemsChecked} item-viewport combos, ${totalStrokeChecks} strokes verified.`);
if (failures > 0) {
  console.error(`\nTOTAL FAILURES: ${failures}`);
  process.exit(1);
}
console.log('\nALL 10-LANGUAGE AUTOMATED CHECKS PASSED WITH 0 FAILURES!');
