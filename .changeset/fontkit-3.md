---
'@lupinum/nuxt-pdf': minor
---

Change the font library fontkit from 2.0.4 to 3.1.1, which closes three denial-of-service bugs in the reading of damaged font files.

Lines can break at other places, and a long document can get a page more or less. Compare your documents before and after the update, first those with an exact layout:

- Inter and other fonts that name a kerning rule twice no longer kern twice. Text without letters, such as `24.0.0` and `1.234,56`, becomes up to 5 % wider, as in a browser.
- A weight of a variable font has whole-number letter widths, as in a browser.
- A font with the `USE_TYPO_METRICS` flag takes its line height from its typographic metrics.
- A letter written as a base and a combining mark, as macOS writes file names, draws the accented letter of the font when the font has that letter, and copies as that letter. A combination that the font has neither as a letter nor as a mark, such as `q` with U+0308 in Roboto, still shows the empty box.
- An accented letter that the font lacks is drawn from its parts when the font has them, such as `ạ` from `a` and a dot. Before, it was an empty box.
- A character that is not in Unicode 12, such as an emoji or a currency sign of a later version, and that your font lacks shows the empty box of the font and gives the warning `PDF_GLYPH_MISSING`; a PDF/A or PDF/UA document fails with `PDF_TREE_INVALID`. The built-in fonts have no empty box: they leave the character out and give the warning. Before, it was left out without a warning.
