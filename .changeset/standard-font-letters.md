---
'@lupinum/nuxt-pdf': patch
---

Fix wrong letters in the built-in fonts. A character that Helvetica, Times or Courier lacks printed another letter: "Łódź" printed as "Aódz". It is now left out, with the warning `PDF_GLYPH_MISSING` as before. Register a font for such names.
