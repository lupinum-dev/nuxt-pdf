---
'@lupinum/nuxt-pdf': patch
---

Remove data that no app needs: the API report from the npm package, and a second copy of the Norwegian hyphenation patterns from the server build (0.57 MB). Norwegian text breaks as before.
