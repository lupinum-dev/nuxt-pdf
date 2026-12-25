---
'@lupinum/nuxt-pdf': patch
---

Fix the allowlist of remote images: a URL such as `https://host/public/..%2Fprivate/a.png` could leave the allowed path on a server that decodes `%2F`. It now fails with `PDF_ASSET_BLOCKED`. Other encoded slashes still work.
