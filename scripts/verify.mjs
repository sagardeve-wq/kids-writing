import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGUAGES } from '../src/data/languages/index.js';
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

console.log('=== 1. Schema & Language Integrity Check (All 13 Languages) ===');
const expectedLangs = ['en','hi','mr','bn','te','ta','gu','kn','ml','pa','or','as','ur'];
assert(Object.keys(LANGUAGES).length === 13, `Expected 13 languages, got ${Object.keys(LANGUAGES).length}`);
expectedLangs.forEach((code) => assert(!!LANGUAGES[code], `Missing language: ${code}`));

const seenIds = new Set();
const scriptReport = [];

for (const code of expectedLangs) {
  const cfg = LANGUAGES[code];
  let totalItems = 0;
  let bezierCount = 0;
  let fallbackCount = 0;
  let numCount = 0;

  for (const tab of cfg.tabs) {
    const list = cfg.items[tab.key];
    assert(Array.isArray(list) && list.length > 0, `${code}.${tab.key} is empty`);
    for (const item of list) {
      totalItems++;
      assert(!!item.id, `${code}.${tab.key} missing id`);
      assert(!seenIds.has(item.id), `Duplicate ID: ${item.id}`);
      seenIds.add(item.id);
      assert(!!item.char, `${item.id} missing char`);
      assert(!!item.group, `${item.id} missing group`);
      assert(!!item.category, `${item.id} missing category`);
      assert(!!item.word, `${item.id} missing word`);
      assert(!!item.englishMeaning, `${item.id} missing englishMeaning`);
      assert(!!item.phonetic, `${item.id} missing phonetic`);
      assert(!!item.ttsText, `${item.id} missing ttsText`);
      assert(item.guideType === 'bezier' || item.guideType === 'glyph-fallback', `${item.id} invalid guideType: ${item.guideType}`);

      if (item.guideType === 'bezier') bezierCount++;
      else fallbackCount++;

      if (item.num) {
        numCount++;
        assert(item.guideType === 'bezier', `Number item ${item.id} must use hand-authored bezier strokes`);
        assert(!!item.intlDigit && String(item.num) === item.intlDigit, `${item.id} intlDigit mismatch`);
      }
    }
  }

  assert(numCount === 50, `${code}: expected 50 numbers (1–50), got ${numCount}`);
  scriptReport.push({ code, name: cfg.englishName, dir: cfg.dir, totalItems, bezierCount, fallbackCount });
}

// Verify Marathi exact conventions from index_4.html
const mr = LANGUAGES.mr;
assert(mr.items.swar[mr.items.swar.length - 1].char === 'ऋ', 'Marathi Swar must end with ऋ');
const mrWords = new Map(mr.items.vyanjan.map((x) => [x.char, x.word]));
assert(mrWords.get('ख') === 'खरबूज', 'Marathi ख must be खरबूज');
assert(mrWords.get('घ') === 'घड्याळ', 'Marathi घ must be घड्याळ');
assert(mrWords.get('त') === 'तलवार', 'Marathi त must be तलवार');
assert(mrWords.get('ळ') === 'बाळ', 'Marathi ळ must be बाळ');
assert(mrWords.has('क्ष') && mrWords.has('ज्ञ'), 'Marathi must include क्ष and ज्ञ');
assert(LANGUAGES.ur.dir === 'rtl', 'Urdu must be full RTL');

console.table(scriptReport);

console.log('=== 2. Unlock Security Audit (Zero Plaintext Codes) ===');
// Decode digests in memory ONLY to scan source files for accidental leaks
function decodeDigest(hex) {
  let out = '';
  for (let i = 0; i < hex.length; i += 2) {
    out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ 0x5A);
  }
  return out;
}
const decodedSecrets = APP_CONFIG.UNLOCK_DIGESTS.map(decodeDigest);
assert(decodedSecrets.length >= 5, 'Expected existing UNLOCK_DIGESTS preserved');
const sampleOk = await verifyUnlockCode(decodedSecrets[0]);
const sampleBad = await verifyUnlockCode('WRONG-CODE-999');
assert(sampleOk === true, 'Valid existing Gumroad digest must verify true');
assert(sampleBad === false, 'Invalid unlock code must verify false');
assert(encodeUnlockDigest(decodedSecrets[0]) === APP_CONFIG.UNLOCK_DIGESTS[0], 'Digest encoder round-trip failed');

let secretLeaks = 0;
function scanDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) scanDir(p);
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
scanDir(path.join(rootDir, 'src'));
const indexHtmlUpper = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8').toUpperCase();
for (const secret of decodedSecrets) {
  const re = new RegExp(`(?<![A-Z0-9])${secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Z0-9])`);
  if (re.test(indexHtmlUpper)) {
    secretLeaks++;
    assert(false, 'Plaintext unlock code leaked in index.html');
  }
}
if (secretLeaks === 0) {
  console.log('Security scan passed: 0 standalone plaintext unlock codes found in src/ or index.html.');
}

console.log('=== 3. Strict Sequential Tracing Simulation (Every Stroke x 3 Viewports) ===');
let totalStrokeChecks = 0;
let totalItemsChecked = 0;

for (const vp of VIEWPORTS) {
  for (const code of expectedLangs) {
    const cfg = LANGUAGES[code];
    for (const tab of cfg.tabs) {
      const list = cfg.items[tab.key];
      for (const item of list) {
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

        // A) Full normal drag completion + single-tap != complete + middle-tap != arm + lift-between-strokes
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
          assert(session.activeStrokeIdx === sIdx, `${item.id} @ ${vp.name}: stroke order drifted`);

          if (!st.isDot) {
            assert(st.dots.length >= 6, `${item.id} @ ${vp.name} stroke ${sIdx}: fewer than 6 dots (${st.dots.length})`);

            // 1. Single tap on start dot != complete
            const startPt = st.dots[0];
            const downRes = session.pointerDown(startPt, 1);
            assert(downRes.event === 'armed', `${item.id} @ ${vp.name} s${sIdx}: start tap failed to arm`);
            session.pointerUp(1);
            assert(!st.completed, `${item.id} @ ${vp.name} s${sIdx}: single tap prematurely completed stroke!`);

            // 2. Middle tap far from start/resume badge != arm
            const nextPt = st.dots[getNextUnhitIndex(st)];
            const farPt = { x: nextPt.x + 120, y: nextPt.y + 120 };
            const wrongRes = session.pointerDown(farPt, 1);
            assert(wrongRes.event === 'wrong_start', `${item.id} @ ${vp.name} s${sIdx}: distant tap armed stroke!`);
            session.pointerUp(1);

            // 3. Resume mid-stroke test on fresh pointer down -> trace to halfway -> lift -> resume -> finish
            const resumeIdx = getNextUnhitIndex(st);
            const rDown = session.pointerDown(st.dots[resumeIdx], 2);
            assert(rDown.event === 'armed', `${item.id} @ ${vp.name} s${sIdx}: resume tap failed to arm`);
            const midStop = Math.floor(st.dots.length * 0.5);
            for (let d = resumeIdx + 1; d <= midStop; d++) {
              session.pointerMove(st.dots[d], 2);
            }
            if (!st.completed && midStop < st.dots.length - 2) {
              // Simulate toddler lifting finger mid-stroke and resuming
              session.pointerUp(2);
              const resume2Idx = getNextUnhitIndex(st);
              const rDown2 = session.pointerDown(st.dots[resume2Idx], 3);
              assert(rDown2.event === 'armed', `${item.id} @ ${vp.name} s${sIdx}: mid-stroke resume failed to arm`);
              for (let d = resume2Idx + 1; d < st.dots.length; d++) {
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
            // DOT stroke taps directly
            const res = session.pointerDown(st.dots[0], 1);
            assert(res.event === 'stroke_complete' || res.event === 'letter_complete', `${item.id} @ ${vp.name} s${sIdx}: dot tap did not complete`);
          }

          assert(st.completed === true, `${item.id} @ ${vp.name} s${sIdx}: full drag did NOT complete stroke (dots=${st.dots.length}, dragDist=${st.dragDist.toFixed(1)}, totalLen=${st.totalLen.toFixed(1)})`);
          // Lift-between-strokes gate MUST reset armed & drawing immediately after finish
          assert(session.strokeArmed === false && session.isDrawing === false, `${item.id} @ ${vp.name} s${sIdx}: strokeArmed/isDrawing not reset after stroke complete!`);
        }

        assert(session.isLetterComplete === true, `${item.id} @ ${vp.name}: letter not marked complete after all strokes`);
      }
    }
  }
}

console.log(`Simulation complete: ${totalItemsChecked} item-viewport combos, ${totalStrokeChecks} strokes verified.`);

if (failures > 0) {
  console.error(`\nTOTAL FAILURES: ${failures}`);
  process.exit(1);
}
console.log('\nALL AUTOMATED CHECKS PASSED WITH 0 FAILURES!');
