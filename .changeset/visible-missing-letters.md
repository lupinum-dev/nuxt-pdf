---
"@lupinum/nuxt-pdf": minor
---

Change what a built-in font shows for a letter it does not contain.

Helvetica, Times and Courier hold Western European letters only. A letter such as "Ł" was left out of the page, so a name could be wrong without a sign of it. It now shows as "?". The layout warning `PDF_GLYPH_MISSING` stays the same. Lines with such a letter get a little wider. Register a font that contains the letter to show it.
