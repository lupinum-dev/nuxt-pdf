---
'@lupinum/nuxt-pdf': patch
---

Add support for `comark` 0.11, the optional package that `parseRichTextMarkdown` uses. Versions 0.8 and 0.9 still work.

- Component props and words such as `(:note)` give the same model with each version.
- comark 0.11 prints texts that older versions lost: two footnotes side by side (`[^1][^2]`), a footnote definition inside a code block, and text after a `{` without a `}`.
- With comark 0.11, a footnote definition between two list items ends the list. Put the definitions at the end of the text.
