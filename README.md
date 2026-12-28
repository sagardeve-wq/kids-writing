# Bharat Kids Notebook — Learn & Write (Ages 2–4)

An ad-free, toddler-friendly (ages 2–4) multilingual web app covering **English + 12 major Indian languages**, **letters and numbers 1–50**, with **Learn Mode** and **Write Mode strictly separated** into clean, focused experiences.

Zero npm runtime dependencies — pure modular ES modules + Vanilla CSS + Canvas/SVG, ready for 1-click Vercel deployment.

## Supported Languages (13)

| Code | Language | Script / Dir | Guide Integrity |
|------|----------|--------------|-----------------|
| `en` | English | Latin (`LTR`) | 100% hand-authored Bezier (102/102) |
| `hi` | हिन्दी (Hindi) | Devanagari (`LTR`) | 100% hand-authored Bezier (99/99) |
| `mr` | मराठी (Marathi) | Devanagari (`LTR`) | 100% hand-authored Bezier (99/99) — preserves `ऋ` last in Swar, `ळ, क्ष, ज्ञ`, `ख–खरबूज`, `घ–घड्याळ`, `त–तलवार`, `ळ–बाळ`, ribbon-loop `४` |
| `ur` | اردو (Urdu) | Perso-Arabic (`RTL`) | 100% hand-authored Bezier (89/89) — full RTL layout |
| `bn` | বাংলা (Bengali) | Bengali (`LTR`) | Digits `1–50`: Bezier (50) · Letters: deterministic Zhang-Suen `glyph-fallback` (46) |
| `te` | తెలుగు (Telugu) | Telugu (`LTR`) | Digits `1–50`: Bezier (50) · Letters: `glyph-fallback` (50) |
| `ta` | தமிழ் (Tamil) | Tamil (`LTR`) | Digits `1–50`: Bezier (50) · Letters: `glyph-fallback` (31) |
| `gu` | ગુજરાતી (Gujarati) | Gujarati (`LTR`) | Digits `1–50`: Bezier (50) · Letters: `glyph-fallback` (47) |
| `kn` | ಕನ್ನಡ (Kannada) | Kannada (`LTR`) | Digits `1–50`: Bezier (50) · Letters: `glyph-fallback` (49) |
| `ml` | മലയാളം (Malayalam) | Malayalam (`LTR`) | Digits `1–50`: Bezier (50) · Letters: `glyph-fallback` (49) |
| `pa` | ਪੰਜਾਬੀ (Punjabi) | Gurmukhi (`LTR`) | Digits `1–50`: Bezier (50) · Letters: `glyph-fallback` (43) |
| `or` | ଓଡ଼ିଆ (Odia) | Odia (`LTR`) | Digits `1–50`: Bezier (50) · Letters: `glyph-fallback` (44) |
| `as` | অসমীয়া (Assamese) | Bengali-Assamese (`LTR`) | Digits `1–50`: Bezier (50) · Letters: `glyph-fallback` (44) |

Every Indian-language number card (1–50) displays: **native numeral • international digit • native spoken word • English phonetic hint**, grouped into `1–10`, `11–20`, `21–30`, `31–40`, `41–50`.

## Key Features

- **Clean 3-Step Entry Flow** — Child name (English + auto-transliterated Devanagari/native) with 3-second voice test, Step 1 Mode (`Learn` / `Write`), Step 2 Language (13 cards), Step 3 Category (`Letters` / `Numbers 1–10 … 41–50`).
- **1-Tap Header Mode Switch** (`👀 Learn` ↔ `✍️ Write`) preserving the exact active item.
- **Learn Mode** — Zero tracing dots, custom animated flat-2D SVG illustrations, sparkle burst on tap, countable `1–50` grids with marimba chimes, `Normal`/`Slow` speech toggle, and `onend`-synchronized auto-slideshow with periodic child-name praise.
- **Write Mode** — Authentic 4-line, nursery 4-line, 2-line Indic/headline, Urdu RTL baseline/midline, and Maths square-box rulings; Dotted vs Light guide toggle; strict sequential dot validation (`hitRadius`, `startRadius`, `>= 0.88` ratio, lift-between-strokes `strokeArmed` gate, mid-stroke resume, read-only Demo animation); 5 crayon swatches + Rainbow Magic brush, confetti, star persistence, and ducked Web Audio xylophone music.
- **Wobble-Free TTS** — Android Chrome fix (`pitch = 1.0`, `80ms` post-cancel debounce, `window.__activeUtterance` retention, `6500ms` duck fallback, regional voice fallback hints).
- **Monetization, Security, Analytics & PDFs** — First 5 items free per category, Gumroad `$19` lifetime unlock link, hidden digest + SHA-256 verification (zero plaintext codes in source), magic `?unlock=` / `?code=` auto-unlock with `history.replaceState`, GA4 `G-S7S7DF67X3`, Welcome-only Contact modal (static non-clickable credit in Learn/Write modes), and 13-language A4 single-line dotted PDF Workbook Studio.

## Scripts

```bash
npm run dev       # Local static server at http://localhost:4173
npm test          # Schema, security, and strict tracing simulation across 320x300, 360x460, 720x460
npm run build     # Builds clean static files into dist/
npm run preview   # Serves dist/ locally
```

## Deploy on Vercel

Configured with `vercel.json` (`buildCommand: "npm run build"`, `outputDirectory: "dist"`). Push to GitHub and Vercel deploys automatically.

---
Made by Sagar Deve
