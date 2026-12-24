---
'@lupinum/nuxt-pdf': patch
---

Fix the Nuxt version check of the module: it now accepts the same versions as the package, `^4.4.8`. Before, Nuxt 5 passed the check, but a build with PDF templates failed there.

Update `@vue/compiler-sfc` to 3.5.48.
