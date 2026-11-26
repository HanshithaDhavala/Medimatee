# MediMate – a medicine assistant for seniors and caregivers

**Vertical:** Healthcare / elder-care assistant.
**Problem:** Elderly people juggle several strips and bottles, can't read small print, and may take duplicates or miss food rules.

## How it works
1. **Capture** – take or upload a photo of a strip, bottle or prescription (or tap *Try sample prescription*).
2. **Quality check** – brightness and blur (Laplacian variance) are tested first; the user is told to retake dark or blurry photos.
3. **Read** – OCR (Tesseract.js, runs in the browser; photo never leaves the device) extracts text, which is matched to a built-in medicine list. Each match is cropped from the photo as its thumbnail.
4. **Explain** – each medicine gets a plain-language card (what it is for, food rule, warnings) in English, Telugu or Hindi, with a Listen button (Web Speech API).
5. **Decide** – logic flags duplicate ingredients (e.g. Dolo + Crocin), drowsiness and grapefruit/food rules, then builds a Morning / Afternoon / Night chart.
6. **Act** – tick doses as taken, see the next dose, print / save as large-print PDF, or share on WhatsApp.

## Extra helpful features
Typed-name search, editable dose times per medicine, taken checklist with daily progress bar, next-dose banner, timed reminders (voice + notification while the page is open), read-my-whole-schedule, saved list (stays after refresh), high-contrast mode, 14 medicines, duplicate-ingredient alert, WhatsApp share for caregivers.

## Run & deploy
`index.html` at the root is a single self-contained file, so it deploys as-is to Vercel, Netlify or GitHub Pages (no build setting needed).
```
npm start        # then open http://localhost:8000
npm test         # logic tests (Node, no dependencies)
npm run build    # rebuilds index.html from src/ after you edit the sources
```

## Structure
`src/logic.js` pure, tested logic · `src/app.js` UI · `src/styles.css` theme · `src/index.html` template · `build.js` inlines them into the root `index.html` · `tests/` unit tests.

## Accessibility & security
18px+ text with A-/A+ toggle, high contrast, large tap targets, skip link, ARIA live status, visible focus, reduced-motion support. No `innerHTML` (all text via `textContent`), Content-Security-Policy, no accounts, no data stored or sent.

## Assumptions
- Medicine list is a small demo set (14 brands); default dose times are typical, so users can edit them per card. The prescription's own instructions always win.
- First OCR scan needs internet to fetch the OCR engine.
- Informational aid only; it does not replace a doctor or pharmacist.
