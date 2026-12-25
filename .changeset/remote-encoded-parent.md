---
'@lupinum/nuxt-pdf': patch
---

Fix the allowlist of remote images: an encoded `..` path segment is now read as one, so the address fails with `PDF_ASSET_BLOCKED`. Other encoded slashes still work.
