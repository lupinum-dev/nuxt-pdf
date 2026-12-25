---
'@lupinum/nuxt-pdf': patch
---

Remove data that no app needs: the API report from the npm package, and two copies of the Norwegian hyphenation patterns from the server build (1.1 MB). Norwegian text breaks as before.
