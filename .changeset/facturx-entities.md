---
'@lupinum/nuxt-pdf': patch
---

Fix the check of `<PdfFacturX>`: XML with an unknown entity such as `&constructor;`, or a character reference with a capital X, now fails as not well-formed. Add the type `PdfRichTextWarning` to `@lupinum/nuxt-pdf/server`.
