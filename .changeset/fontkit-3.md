---
'@lupinum/nuxt-pdf': minor
---

Change the font library fontkit from 2.0.4 to 3.1.1, which closes three denial-of-service bugs in the reading of damaged font files.

Lines can break differently, so compare the pages of documents with an exact layout:

- Inter and other fonts that name a kerning rule twice no longer kern twice. Text without letters, such as `24.0.0` and `1.234,56`, becomes up to 5 % wider, as in a browser.
- A weight of a variable font has whole-number letter widths, as in a browser.
- A font with the `USE_TYPO_METRICS` flag takes its line height from its typographic metrics.
- A letter written as a base and a combining mark draws the accented letter of the font.
- A character that Unicode has not assigned shows the missing-glyph box and gives the warning `PDF_GLYPH_MISSING`. Before, it was left out without a warning.
