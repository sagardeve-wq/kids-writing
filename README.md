# Bharat Kids Notebook — Learn & Write (Ages 2–4)

An ad-free, toddler-friendly (ages 2–4) web app covering **10 research-backed, high-demand diaspora languages**, **letters and numbers 1–50**, with a **3-Beat Stroke-Memory Animation System inside Learn & Remember Mode** and strictly separated **Write Practice Mode**.

Zero npm runtime dependencies — modular ES modules + Vanilla CSS + Canvas/SVG, configured for 1-click Vercel deployment.

## Supported Languages (10, Ordered by Priority)

| Priority | Code | Language | Script / Dir | Guide Integrity |
|----------|------|----------|--------------|-----------------|
| Base | `en` | English | Latin (`LTR`) | 100% hand-authored Bezier (102/102) |
| Base | `hi` | हिन्दी (Hindi) | Devanagari (`LTR`) | 100% hand-authored Bezier (99/99) |
| Base | `mr` | मराठी (Marathi) | Devanagari (`LTR`) | 100% hand-authored Bezier (99/99) — preserves `ऋ` last in Swar, `ळ, क्ष, ज्ञ`, `ख–खरबूज`, `घ–घड्याळ`, `त–तलवार`, `ळ–बाळ`, ribbon-loop `४` |
| Tier 1 | `te` | తెలుగు (Telugu) | Telugu (`LTR`) | 100% hand-authored Bezier (100/100) — rounded loops, `talakattu` tick last where traditional |
| Tier 1 | `ta` | தமிழ் (Tamil) | Tamil (`LTR`) | 100% hand-authored Bezier (81/81) — fluid 1–2 stroke loops from inner eye, 3-dot `ஃ` |
| Tier 1 | `pa` | ਪੰਜਾਬੀ (Punjabi) | Gurmukhi (`LTR`) | 100% hand-authored Bezier (93/93) — `ਲਕੀਰ` top bar last, open/partial tops respected |
| Tier 1 | `gu` | ગુજરાતી (Gujarati) | Gujarati (`LTR`) | 100% hand-authored Bezier (97/97) — smooth open curves, no top bar |
| Tier 2 | `ml` | മലയാളം (Malayalam) | Malayalam (`LTR`) | 100% hand-authored Bezier (99/99) — continuous flowing rounded coils |
| Tier 2 | `ur` | اردو (Urdu) | Perso-Arabic (`RTL`) | 100% hand-authored Bezier (89/89) — full RTL layout |
| Tier 2 | `bn` | বাংলা (Bengali) | Bengali (`LTR`) | 100% hand-authored Bezier (96/96) — `মাত্রা` top bar last, open tops & nukta dots last |

Every Indian-language number card (`1–50`) shows **native numeral • international digit • native spoken word • English phonetic hint**, grouped into `1–5 ★` (free starter), `1–10`, `11–20`, `21–30`, `31–40`, `41–50`.

## Key Features

- **3-Step Welcome Flow**: Child name (English + auto-transliterated Devanagari/native) + 3-second Voice Test, Mode (`Learn & Remember` vs `Write Practice`), Language (grouped into `Popular` and `More`), and Category.
- **1-Tap Header Mode Switch** (`👀 Learn` ↔ `✍️ Write`) preserving the exact active letter or number.
- **3-Beat Learn & Remember Mode** (zero interactive tracing dots):
  1. **See & Hear** — Big letter/number + custom animated flat-2D SVG illustration + starting letter highlight + voice-over.
  2. **Watch How to Write** — Mini-notebook using authentic rulings + animated friendly pencil painting a glowing ink trail + popping stroke badges + synchronized rhythmic 2–4 word Stroke Chants.
  3. **Remember & Air-Write** — Shape-matched SVG mnemonic morphs for digits `0–9` & key letters, Tens + Ones visual bundles for `10–50`, personalized air-write cheer, and glowing **`✍️ Try Writing It!`** bridge button.
- **View Toggle**: `Both` | `Picture` | `Movie` + `Normal` / `Slow 🐢` (slows both pencil speed `~1.6×` and TTS rate `0.80` together).
- **Write Practice Mode**: Preserves verified `index_4.html` rulings, Dotted/Light toggle, strict sequential dot validation, lift-between-strokes `strokeArmed` gate, mid-stroke resume, read-only Demo, crayons + rainbow brush, confetti, `localStorage` stars, and ducked xylophone music.
- **Continuous 1-Stroke Human Handwriting Flow**: Connected letter bodies across all 10 languages flow in 1 continuous stroke without unnecessary pen lifts (only detached roofs, dots, slashes, and secondary matras lift).
- **Built-in "Record Your Own Hand" Stroke Studio** (Welcome Screen / `?studio=1` / `#studio`, toddler-safe): Trace any letter or digit directly over the real Google Noto font glyph in your own natural 1-stroke style with RDP + Catmull-Rom Bezier smoothing, Undo, Preview, Reset, and JSON Export/Import. Saved custom strokes apply live to Learn Mode, Write Mode, and Printable A4 PDFs!
- **Monetization, Security, Analytics & PDFs**: First 5 items free per category, Gumroad `$19` lifetime unlock link, hidden digest + SHA-256 verification (zero plaintext codes), magic `?unlock=` / `?code=` query stripping, GA4 `G-S7S7DF67X3`, Welcome-only Contact modal (static non-clickable credit in active modes), and 10-language A4 single-line dotted PDF Workbook Studio.

## Scripts

```bash
npm run dev       # Local static server at http://localhost:4173
npm test          # 10-language schema, dropped-language ban, security & tracing simulation
npm run build     # Builds clean static files into dist/
```

---
Made by Sagar Deve
