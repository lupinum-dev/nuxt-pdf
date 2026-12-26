---
'@lupinum/nuxt-pdf': patch
---

Fix three inputs that could keep the server busy or fill its memory: a rich text table cell with a very large `colspan`, a PNG whose data is larger than its header says, and a filename with a very long run of dots. The first two fail with their usual error at once; the filename is cleaned as before, only faster.
