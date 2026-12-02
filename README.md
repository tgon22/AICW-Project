# Saral Sahayak – Easy Application Helper

**Project:** Using AI to Reduce the Burden on Offices That Receive Thousands of Applications Seeking Important Documents
**Student:** Tashvi Gonuguntla, Chanakya University

A browser-based assistant that helps people with limited literacy or digital skills complete applications for an Income, Birth or Residence Certificate. It asks one simple question at a time (English or Hindi), reads questions aloud, accepts spoken or typed answers, checks them instantly, shows a document checklist, and gives the office a completeness summary. A human officer always makes the final decision.

## Run it
No installation needed. Open `index.html` in Chrome or Edge (voice features need a browser that supports the Web Speech API; typing works everywhere).

## Run the tests
```
node tests/test_forms.js
```
Expected output: `All tests passed` (21 checks).

## Regenerate screenshots and video (optional)
```
pip install playwright && playwright install chromium
python3 tests/make_demo.py
```

## Repository structure
| Path | Contents |
|---|---|
| `index.html`, `src/` | Application source code (`forms.js` rules, `app.js` interface, `style.css`) |
| `tests/` | Automated tests and the demo-recording script |
| `screenshots/` | Project snapshots (fake data only) |
| `video/implementation_demo.mp4` | Screen recording of the working prototype |
| `docs/Project_PPT.pptx` | Presentation |
| `docs/Detailed_Project_Report.docx` | Detailed project report |
| `docs/Project_Synopsis.docx` | Synopsis |
| `AI_USAGE.md` | Disclosure of AI-generated code and content |

## AI techniques
Speech-to-text and text-to-speech (browser APIs), light language processing for spoken numbers, bilingual messaging, and rule-based validation. Generative-AI explanations are future work and are not in this version.

## Limitations
Prototype only; not connected to any government system; format checks only (cannot confirm that an ID really exists); not tested with real users; Hindi text should be reviewed by a native speaker. **Do not enter real personal data.** Nothing is stored or sent anywhere.
