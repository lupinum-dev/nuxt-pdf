# Changelog

All notable changes to `@lupinum/nuxt-pdf` are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project adheres
to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## 1.1.2

### Patch Changes

- [#123](https://github.com/lupinum-dev/nuxt-pdf/pull/123) [`b3ed1af`](https://github.com/lupinum-dev/nuxt-pdf/commit/b3ed1af46a4d776aa81ff8b6d63d84043cccf1cb) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix three inputs that could keep the server busy or fill its memory: a rich text table cell with a very large `colspan`, a PNG whose data is larger than its header says, and a filename with a very long run of dots. The first two fail with their usual error at once; the filename is cleaned as before, only faster.

- [#123](https://github.com/lupinum-dev/nuxt-pdf/pull/123) [`b3ed1af`](https://github.com/lupinum-dev/nuxt-pdf/commit/b3ed1af46a4d776aa81ff8b6d63d84043cccf1cb) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix the check of `<PdfFacturX>`: XML with an unknown entity such as `&constructor;`, or a character reference with a capital X, now fails as not well-formed. Add the type `PdfRichTextWarning` to `@lupinum/nuxt-pdf/server`.

## 1.1.1

### Patch Changes

- [#119](https://github.com/lupinum-dev/nuxt-pdf/pull/119) [`84cf98e`](https://github.com/lupinum-dev/nuxt-pdf/commit/84cf98e72f32707375ff52bddaa50f11443a4b53) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add support for `comark` 0.11, the optional package that `parseRichTextMarkdown` uses. Versions 0.8 and 0.9 still work.
  
  - Component props and words such as `(:note)` give the same model with each version.
  - comark 0.11 prints texts that older versions lost: two footnotes side by side (`[^1][^2]`) and text after a `{` without a `}`.
  - With comark 0.11, a footnote definition between two list items ends the list. Put the definitions at the end of the text.

- [#121](https://github.com/lupinum-dev/nuxt-pdf/pull/121) [`7ca487d`](https://github.com/lupinum-dev/nuxt-pdf/commit/7ca487d5c37da71958abfa8dbda8cc72e17b050f) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix the install in a project with TypeScript 6: npm refused it, because the package allowed only TypeScript 5.9. Now it allows 5.9 and 6.

## 1.1.0

### Minor Changes

- [#113](https://github.com/lupinum-dev/nuxt-pdf/pull/113) [`e110f7a`](https://github.com/lupinum-dev/nuxt-pdf/commit/e110f7a3d0a83dd9b4edde9dfa8cf4879ccdd797) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change the font library fontkit from 2.0.4 to 3.1.1, which closes three denial-of-service bugs in the reading of damaged font files.
  
  Lines can break at other places, and a long document can get a page more or less. Compare your documents before and after the update, first those with an exact layout:
  
  - Inter and other fonts that name a kerning rule twice no longer kern twice. Text without letters, such as `24.0.0` and `1.234,56`, becomes up to 5 % wider, as in a browser.
  - A weight of a variable font has whole-number letter widths, as in a browser.
  - A font with the `USE_TYPO_METRICS` flag takes its line height from its typographic metrics.
  - A letter written as a base and a combining mark, as macOS writes file names, draws the accented letter of the font when the font has that letter, and copies as that letter. A combination that the font has neither as a letter nor as a mark, such as `q` with U+0308 in Roboto, still shows the empty box.
  - An accented letter that the font lacks is drawn from its parts when the font has them, such as `ạ` from `a` and a dot. Before, it was an empty box.
  - A character that is not in Unicode 12, such as an emoji or a currency sign of a later version, and that your font lacks shows the empty box of the font and gives the warning `PDF_GLYPH_MISSING`; a PDF/A or PDF/UA document fails with `PDF_TREE_INVALID`. The built-in fonts have no empty box: they leave the character out and give the warning. Before, it was left out without a warning.

- [#114](https://github.com/lupinum-dev/nuxt-pdf/pull/114) [`596f86e`](https://github.com/lupinum-dev/nuxt-pdf/commit/596f86e6b9d1463aa9badb9b3c4a317bd4ca53b2) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add preview support for Nuxt 5. The package now installs on Nuxt 5 alpha versions, and an app needs no `vite.vue.exclude` for its `pdfs/` folder. Nuxt 4 stays the supported version until Nuxt 5 is stable.

- [#118](https://github.com/lupinum-dev/nuxt-pdf/pull/118) [`73e5b76`](https://github.com/lupinum-dev/nuxt-pdf/commit/73e5b76740e43603b525ba419314fde6f0b387a0) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change what a built-in font shows for a letter it does not contain.
  
  Helvetica, Times and Courier hold Western European letters only. A letter such as "Ł" was left out of the page, so a name could be wrong without a sign of it. It now shows as "?". The layout warning `PDF_GLYPH_MISSING` stays the same. Lines with such a letter get a little wider. Register a font that contains the letter to show it.

### Patch Changes

- [#113](https://github.com/lupinum-dev/nuxt-pdf/pull/113) [`e110f7a`](https://github.com/lupinum-dev/nuxt-pdf/commit/e110f7a3d0a83dd9b4edde9dfa8cf4879ccdd797) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Remove `CONFORMANCE.md` and `CONTRACTS.md` from the npm package. Read [CONFORMANCE.md](https://github.com/lupinum-dev/nuxt-pdf/blob/main/CONFORMANCE.md) on GitHub.

- [#114](https://github.com/lupinum-dev/nuxt-pdf/pull/114) [`596f86e`](https://github.com/lupinum-dev/nuxt-pdf/commit/596f86e6b9d1463aa9badb9b3c4a317bd4ca53b2) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Remove data that no app needs: the API report from the npm package, and two copies of the Norwegian hyphenation patterns from the server build (1.1 MB). Norwegian text breaks as before.

## 1.0.2

### Patch Changes

- [#115](https://github.com/lupinum-dev/nuxt-pdf/pull/115) [`2c0aaa9`](https://github.com/lupinum-dev/nuxt-pdf/commit/2c0aaa9992655e42ef4622bbe5f1ae556fbfe193) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change the error for an HTML element in a template, such as `<div>`: it now names the PDF components to use instead.

- [#115](https://github.com/lupinum-dev/nuxt-pdf/pull/115) [`2c0aaa9`](https://github.com/lupinum-dev/nuxt-pdf/commit/2c0aaa9992655e42ef4622bbe5f1ae556fbfe193) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix the allowlist of remote images: an encoded `..` path segment is now read as one, so the address fails with `PDF_ASSET_BLOCKED`. Other encoded slashes still work.

- [#115](https://github.com/lupinum-dev/nuxt-pdf/pull/115) [`2c0aaa9`](https://github.com/lupinum-dev/nuxt-pdf/commit/2c0aaa9992655e42ef4622bbe5f1ae556fbfe193) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix wrong letters in the built-in fonts. A character that Helvetica, Times or Courier lacks printed another letter: "Łódź" printed as "Aódz". It is now left out, with the warning `PDF_GLYPH_MISSING` as before. Register a font for such names.

## 1.0.1

### Patch Changes

- [#108](https://github.com/lupinum-dev/nuxt-pdf/pull/108) [`3489c49`](https://github.com/lupinum-dev/nuxt-pdf/commit/3489c49ecd8dc4d07ca26cebc558e62c2a738ece) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix `validateEInvoice` for form input, missing numbers and XRechnung cash discounts.
  
  It reports a field with the wrong type, such as `lines: [null]`, as `PDF-VALUE` and does not throw. It reports a missing required number, such as `quantity`, with its EN 16931 rule, such as `BR-22`. For `XRECHNUNG`, it reports cash discount (Skonto) lines in `payment.terms` with a wrong format as `BR-DE-18`.
  
  The messages for a missing optional peer dependency name the supported version in the install command.

- [#105](https://github.com/lupinum-dev/nuxt-pdf/pull/105) [`6d70363`](https://github.com/lupinum-dev/nuxt-pdf/commit/6d70363c068ddb18f2d05c0ee1a7b51ccb4074d7) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change the `postcss` dependency to 8.5.35.

- [#75](https://github.com/lupinum-dev/nuxt-pdf/pull/75) [`c5098b4`](https://github.com/lupinum-dev/nuxt-pdf/commit/c5098b449b73fcb57612ff5955a67eb088f94722) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix the Nuxt version check of the module: it now accepts the same versions as the package, `^4.4.8`. Before, Nuxt 5 passed the check, but a build with PDF templates failed there.
  
  Update `@vue/compiler-sfc` to 3.5.48.

## 1.0.0

### Major Changes

- [#103](https://github.com/lupinum-dev/nuxt-pdf/pull/103) [`460a24e`](https://github.com/lupinum-dev/nuxt-pdf/commit/460a24ea4cf0ac55edcf316b5fc7be88c3d6d6c3) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change to the first stable version: 1.0.0 leaves the `beta` prerelease line
  
  The components, style keys, module options, error codes and test helpers of this release are the stable contract. A change that breaks them now comes only in a new major version.
  
  Migration: an application on `0.4.0-beta.6` follows the [upgrade guide](https://nuxt-pdf.lupinum.com/docs/upgrade-guide); every change it lists is in this release.

### Minor Changes

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add multi-column layout: `columnCount`, `columnWidth`, `columnGap`, `columnFill`, `columnSpan` and column rules lay a view's children out in columns across pages
  
  As in CSS, the columns are balanced on the page where their content ends (`columnFill: 'balance'`, the default); `columnFill: 'auto'` fills them in order to the page end. `columnGap` takes a length or `'normal'` (1em of the node's font size). `columnRuleWidth`, `columnRuleStyle` and `columnRuleColor` draw a line between the columns (no rule without a width, `solid` and black unless set); in a `<style>` block `column-rule` sets all three. `columns` is a shorthand, and `break="column"` starts the next column, and the next page after the last. A `PdfPage` with `columnCount` or `columnWidth` lays its flow out in columns and keeps its `fixed` header and footer as wide as the page. A container with a `height` or `maxHeight` fills its columns to that height. Content that needs more columns than such a container has, and columns inside columns, fail with `PDF_LAYOUT_ERROR`. Column keys that the layout would ignore or change fail with `PDF_TREE_INVALID`: `columnCount` on a `PdfText`, a column container in a `fixed` node, `break="column"` outside a column, a rule key on a primitive other than `PdfView` and `PdfPage`, and a percentage `height`, `minHeight` or `maxHeight` on a direct child of a column container.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add `PdfContents`, a table of contents from the bookmarks of the document, and `PdfLeader`
  
  Each entry is one text: the title of a bookmark, a leader and the page number at the right edge, linked to its node. `levels` sets how many outline levels it lists (default 3), `leader="none"` removes the leader, and `styles` (`page`, `title`, `leader`) changes the parts of the entries. `contents: false` in a bookmark keeps a node out of the contents. `<PdfLeader />` goes inside a `PdfText` between two parts of a line and draws a dotted, dashed or solid line on the baseline; the text after it ends at the right edge, and no line breaks at it.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add template source positions to errors, layout warnings and the development preview, keep `nuxt dev` running when a template fails to compile, and fix build error positions
  
  In development, PDF tree errors and layout warnings carry `source` (`PdfSourcePosition`: file, line and column). The preview opens that position in the editor, shows the reason of a tree error and has a Layout boxes toggle. A template or a component under `pdfs/` that fails to compile no longer stops `nuxt dev`: the preview marks the template with "Compile error" and shows the message and source position, a render of it fails with `PDF_TEMPLATE_INVALID` and `source`, and saving the fixed file renders it again. A production build still fails on the error. Adding or removing a `.vue` file under `pdfs/` rebuilds the registry without restarting Nuxt; fonts and images still restart it. Production output contains no source positions. The types `PdfSourcePosition` and `PdfLayoutWarning` are exported from `#pdf`, `@lupinum/nuxt-pdf` and `@lupinum/nuxt-pdf/server`.
  
  Build and preview fixes:
  
  - Template compile errors give the file line and the right column, and SFC parse errors the right column. An unknown `<Pdf…>` tag fails the build with its position and the nearest known name.
  - A syntax error in an imported helper `.ts`, or a helper that imports a missing module, fails only the templates that import it in development, at the helper's position. A missing import fails `nuxt build` and the standalone build at the import in the `.vue` file, with a code frame.
  - A `defineOptions()` call that is not a standalone top-level statement in `<script setup>`, such as `void defineOptions({ name: 'Invoice' })`, fails the build with its position. Before, the render failed with `PDF_RENDER_ERROR` "defineOptions is not defined".
  - A tag with an uppercase letter after a hyphen, such as `<pdf-View>`, gets the same checks and source positions as `<PdfView>`.
  - A folder whose name starts with two dots, such as `..shared`, is inside the project: its helper modules are checked at build time and watched in `nuxt dev`.
  - The `/_pdf` preview shows Vue's message for an unresolved component, says when the template threw while rendering, and logs render failures once in the terminal. A template without props previews without `sampleData`, the index says "no props", "sample data" or "no preview data" for each template, and the preview of a template whose key contains `/_pdf` works.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add e-invoices: `PdfFacturX` embeds the XML of a Factur-X or ZUGFeRD invoice, from your XML or from invoice data
  
  `PdfFacturX` (props `xml`, `profile`, `relationship`) embeds the CII XML of a Factur-X or ZUGFeRD hybrid invoice as `factur-x.xml` (`xrechnung.xml` for `XRECHNUNG`). Its `PdfDocument` must claim `conformance="PDF/A-3b"` or `"PDF/A-3a"`; without a PDF/A-3 level, the render fails with `PDF_TREE_INVALID`. With `xml`, the application writes the XML, and Nuxt PDF checks only that it names the given profile. Its bytes count against `pdf.limits.maxTotalAttachmentBytes`.
  
  `<PdfFacturX :invoice="invoice" profile="EN 16931" />` writes the EN 16931 CII XML from invoice data during the render, for the profiles `MINIMUM`, `BASIC WL`, `BASIC`, `EN 16931` and `XRECHNUNG`. `computeEInvoice` returns the totals the XML holds, for the template to print. `validateEInvoice` lists every broken EN 16931 or XRechnung rule with its field path, and `renderEInvoiceXml` writes an XRechnung or Factur-X XML on the server. Invalid invoice data fails with the new code `PDF_INVOICE_INVALID` and `error.issues`. The functions are available in templates without an import, from `#pdf` and from `@lupinum/nuxt-pdf/server`; the types from `@lupinum/nuxt-pdf`, with the new exported types `PdfFacturXProps`, `PdfFacturXProfile` and `PdfFacturXRelationship`.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add the style key `float`: `'top'` or `'bottom'` moves a `PdfView`, `PdfImage`, `PdfSvg` or `PdfTable` to the top or the bottom of its page or column, or across all columns
  
  A float leaves the flow at its place in the source and goes to the edge of the first page or column that reaches that place and has room for it and its notes. Floats of one side keep their source order, a float that does not fit waits for the next area, and the flow fills the room around it. A float sits in the page flow, in a column, or inside plain views (column direction, no fixed height, not a row, a link or a table). With `columnSpan: 'all'` in a column container, a float spans all columns at the top or the bottom of the container's part on the page, and the columns run on around it. In `PdfRichText`, `float` in `styles.image` floats every image and figure. A float in a view that is not plain, inside another float, in a rich text list item, or with `break`, `keepWithNext` or `minPresenceAhead` fails at mount with `PDF_TREE_INVALID`. A float higher than its page, column or sized container fails with `PDF_LAYOUT_ERROR`. A document without floats lays out as before.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add the style key `fontVariantNumeric`: `'tabular-nums'` gives every digit the same width, so amounts line up in columns
  
  It turns on the font's `tnum` feature and is inherited like the other font keys. A font without the feature keeps its digits.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add footnotes with `PdfFootnote` and in rich text
  
  A `PdfFootnote` inside a `PdfText` marks its place with a number, and its content is the note. `PdfDocument` takes `footnotes: 'document' | 'page'` for the numbering and `footnoteStyles: { mark, note, area, rule }` for the styles of every footnote (`rule: false` for no line over the notes). The number in front of each note links back to its mark. On a page with column containers, the note area spans the content width below all columns, with the notes of every column in reading order; a column container that ends on the page is balanced above the notes, and when its notes leave too little room, it continues on the next page and is balanced there.
  
  Rich text maps Markdown footnotes (`[^1]` and `[^1]: The note.`), the footnote markup of Markdown renderers in HTML, and the new model inline `PdfRichFootnote`. `PdfRichInline` now includes `PdfRichFootnote`, so code that switches over every inline type needs a branch for it. A Markdown reference without a definition, a note with more than one paragraph or with no text, and a definition line inside a fenced code block fail with `PDF_RICH_TEXT_INVALID`.
  
  In a PDF/UA-1 or PDF/A-3a document the mark is a `Reference` with its `Link`, and the note is a `Note` with an `ID` right after it, which holds a `Lbl` with the link back and the note text; a footnote in a decorative node or inside a figure fails there with `PDF_TREE_INVALID`. An `id` that starts with `__nuxtPdfFootnote-`, which the notes and their marks use, fails with `PDF_TREE_INVALID`.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add fillable form fields: `PdfTextField`, `PdfCheckbox`, `PdfSelect` and `PdfRadio` write AcroForm fields that a reader fills in and saves
  
  Nuxt PDF draws each field itself, so a field looks the same in every reader: the style sets `fontSize`, `color`, `textAlign`, `padding`, the border and the background, and field colors have no alpha. Fields need a `width` and `height` and unique names. `PdfRadio` options with the same `name` form one field and the reader keeps at most one option on; each option has its own `value`, `label` and place in the layout, also on another page. Fields draw in Helvetica with WinAnsi characters. In a PDF/A or PDF/UA-1 document a field draws its value in its registered TrueType font, embedded whole (set `fontFamily` on the page or the field); a field without a registered font, a font with CFF outlines, or a value with a character the font lacks fails with `PDF_TREE_INVALID`. In a tagged document (PDF/UA-1, PDF/A-3a) each field is a `Form` element in reading order and needs a `label` (each radio option its own). Two checked radio options, a value used twice, `readOnly` or `required` on some options only, a radio that shares its name with another field, and a `PdfFacturX` invoice with fields fail with `PDF_TREE_INVALID`.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add `keepWithNext` and the layout warning `PDF_KEEP_IGNORED`, and fix two cases of `minPresenceAhead`
  
  `keepWithNext` starts a node on the page where the next node in its container starts. Put `keep-with-next` on a heading to keep it with the first lines of its paragraph or the first row of its table, or on a `PdfTableRow` to keep it with the next row. Keeps chain, nodes that show nothing (such as an anchor view) are skipped, a keep on the last node of a view keeps that node with the node after the view (the last row of a table moves with the totals, the rest of the table stays), a keep before a node with `break` has no effect, and a keep higher than the page has no effect. On a `PdfPage`, a `fixed` node, a text inside another text, inside a row, inside a `column-reverse` container or inside a table cell it fails with `PDF_TREE_INVALID`.
  
  `PDF_KEEP_IGNORED` reports a `keepWithNext` chain or a `minPresenceAhead` that cannot hold: the nodes that keep together are higher than the page's content area, or the node starts a page, where a move gains nothing. Pagination drops such a keep and breaks the nodes as without it. The warning comes once per chain, on the first page where the keep is dropped, and names the first node of the chain.
  
  `minPresenceAhead` no longer counts content after a node with `break`, which starts a new page anyway, so a node before it no longer moves to the next page for it. It now also works on a node whose bottom margin is `auto`: a margin or padding that the layout computes as 0 (`auto`, `0%`) is 0 in the box.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add PDF/A-3b output with `conformance` on `PdfDocument`
  
  `conformance="PDF/A-3b"` writes PDF 1.7 with XMP metadata, an sRGB output intent and a MIME type on every embedded file; veraPDF validates the output. Every text must use a registered font: a text in a standard PDF font fails with `PDF_TREE_INVALID` and its source position. A `PdfNote` and a `pdfVersion` other than `1.7` fail too. New exported type: `PdfConformance`.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add `PdfAttachment` to embed files in a PDF
  
  The file content comes from a string or a `Uint8Array`, never from a path or URL. New exported types: `PdfAttachmentProps` and `PdfAttachmentRelationship`.
  
  The new `pdf.limits.maxTotalAttachmentBytes` option caps the total attachment bytes of one render (default 32 MiB). `getPdfAttachments` and the type `ParsedPdfAttachment` from `@lupinum/nuxt-pdf/test` read the attachments of a rendered PDF.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add password protection: `PdfDocument` `protection` encrypts the PDF with AES-256 (revision 6), with an open password, an owner password and reader permissions
  
  `renderPdfTemplate`, `renderPdfSfc` and `parsePdf` take a `password` to open a protected PDF. Protection conflicts with PDF/A and `PdfFacturX` and fails with `PDF_TREE_INVALID`. A protected PDF gets new random keys on every render, so its bytes differ each time.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add `PdfTable`, `PdfTableHeader`, `PdfTableRow` and `PdfTableCell`, with `'auto'` columns, `colspan` and `rowspan`
  
  The header repeats on every page of the table; a header that would end a column alone moves to the next column. A row that splits across pages keeps each cell in its column on both pages, and a cell whose lines fit stays on its page. A column is a share (a number), a width with a unit or a percentage (`'80pt'`, `'30%'`), `'auto'` (as wide as its widest cell on one line; share columns take the rest) or an object `{ width, align, style }` whose `align` and `style` apply to each cell that starts in the column. `colspan` and `rowspan` on `PdfTableCell` span columns and rows. A table whose columns need more room than it has to keep their longest words whole gives the layout warning `PDF_TABLE_COLUMNS_TOO_NARROW`.
  
  A cell is as wide as its columns, so the column decides: a `width`, `minWidth` or `maxWidth` on a cell fails with `PDF_TREE_INVALID` unless every column it covers is `'auto'`, a horizontal margin narrows the cell inside its column, and a percentage or `'auto'` horizontal margin, `flex`, `flexBasis`, `flexGrow`, `flexShrink` and `position: 'absolute'` on a cell fail with `PDF_TREE_INVALID`. A cell that spans percentage and length columns rejects a right margin (`margin`, `marginHorizontal`, `marginRight`). A row or cell directly inside a cell fails (put a `PdfTable` in the cell), errors name the table component, and a static `colspan="2"` fails with the hint to bind it as `:colspan="2"`. A `PdfTableCell` always renders a `PdfView`: a cell with only text puts it in one `PdfText` child, so `align` and `justifyContent` act the same whatever the content, and that text takes `maxLines`, `textOverflow`, `textDecorationColor` and `textDecorationStyle` from the cell's style. New exported types: `PdfTableProps`, `PdfTableHeaderProps`, `PdfTableRowProps`, `PdfTableCellProps`, `PdfTableColumn`, `PdfTableColumnWidth` and `PdfTableColumnOptions`.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add `PdfRichText` to print rich text from a CMS: editor HTML, a rich text model, Markdown or comark
  
  `<PdfRichText :html="article.body" />` prints the HTML of a rich text editor (TipTap, Lexical, Quill and others) with headings, paragraphs, lists, quotes, code, rules, links, images, tables and the marks bold, italic, underline, strikethrough, code, superscript and subscript. `content` takes a rich text model instead. `parseRichTextHtml` and `validateRichText` are available in templates without an import, from `#pdf` and from `@lupinum/nuxt-pdf/server`; the model types from `@lupinum/nuxt-pdf`. `parseRichTextMarkdown(markdown)` parses Markdown with comark into the model, and the `comark` prop takes a document that comark or Nuxt Content already parsed; the `components` prop maps comark components such as `::callout{tone="tip"}` to your own Vue components.
  
  Heading sizes (200 % to 90 % of the body size), captions, margins, paddings and the list indent are `em` lengths, so they follow the font size the rich text inherits, and a heading keeps with the first lines of what follows (`keepWithNext`). `styles` changes single elements, `bookmarks` writes headings as outline entries, and tagged documents get `H1` to `H6`, `P`, `L`, `BlockQuote`, `Link`, `Figure` and `Table`. Images (`img`, `figure` with `figcaption`, Markdown images) load by the rules of `PdfImage`; a refused image fails the render, or with `brokenImages="placeholder"` prints its alt text in a box and adds an entry to `diagnostics.imageWarnings`. Tables keep the header row, `colspan`, `rowspan` and the cell alignment.
  
  `result.diagnostics.richTextWarnings` lists the links, attributes, tags, values, components and props of `html` and `comark` input that `PdfRichText` dropped or changed, one entry per code and name with a count; the render still succeeds. In development each entry also has a snippet of the markup and the source position of the `PdfRichText`; production diagnostics stay content-free. New types: `PdfRichTextWarning` and `PdfRichTextWarningCode`.
  
  Input over a limit or a wrong model fails with the new code `PDF_RICH_TEXT_INVALID` and `error.issues`; Markdown is limited to 250,000 characters and to the new option `pdf.limits.markdownTimeoutMs` (default 5,000 ms), which fails with `PDF_LIMIT_EXCEEDED`. `comark` (`^0.8.1 || ^0.9.2`) is a new optional peer dependency; install it only for Markdown. Without it, `nuxt dev` and `nuxt build` print no warning about it.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add running headers and carried subtotals: `running` sets a value, and `PdfRunningText` prints it on each page
  
  `running` on a `PdfText` sets a value, and `PdfRunningText` prints the value set by the node at the very top of the page, otherwise the last value set before the page. `:running="{ name, text }"` sets a value of its own, such as a short title. `PdfRunningText` takes `at="before"` (the value before the page) and `at="end"` (the last value set on the page), and `PdfTableRow` takes `:running`, so a table can show a carried subtotal; `fixed` nodes with `pages="not-last"` show it on every page but the last. A running token whose value is not known yet, and one in an `'auto'` table column, takes the room of the value of its name that needs the most room. A `PdfRunningText` directly in a view fails with the hint to put it inside a `<PdfText>`, as the other page tokens do.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add `<style>` blocks to PDF templates, with classes, file-local variables, `v-bind()` and `@import`
  
  Plain `<style>` blocks compile at build time to `PdfStyle` objects. `class` and `:class` work on primitives and local components; `style` wins over classes. Variables are declared in `:root { --name: value }` and read with `var(--name)`. `.row.total` matches an element with both classes; `.total .cell` matches a `.cell` inside a `.total` element of the same template; a rule with more classes wins, then the order of the block. `v-bind()` reads a script binding, an import or a prop as a whole value. `@import './theme.css'` reads the variables and rules of a local `.css` file, relative to the importing file or through a Nuxt alias; the file must lie inside the project, and `nuxt dev` watches it. A `border` shorthand takes a width and a color without a style and paints it solid, unlike in a browser; `gap` takes one or two lengths. Lengths take the units of style objects; colors are hex, names and the `rgb()`, `hsl()` and `hwb()` forms. An unsupported selector, property, unit or color, and a `class` on `<template>` or `<slot>`, fail the build with file, line and column. `postcss` is a new direct dependency.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add the style keys `alignContent`, `alignSelf`, `rowGap`, `objectPosition` and `verticalAlign`, percentage font sizes and `em` lengths
  
  - `alignContent` (`align-content`) places the lines of a wrapping container on its cross axis. `alignSelf` (`align-self`) aligns one node on its parent's cross axis. `rowGap` (`row-gap`) sets the space between the children of a column or the lines of a wrapping row; it must be 0 or more. `objectPosition` (`object-position`) places a `PdfImage` in the free space that `objectFit` leaves, as in CSS; offsets from an edge, such as `right 10pt bottom 4pt`, are not supported. All four failed with `PDF_TREE_INVALID` before.
  - `verticalAlign: 'super'` and `'sub'` on a text or link inside a text raise it by a third or lower it by a fifth of the parent's font size. In rich text, `<sup>` and `<sub>` (also raw HTML in Markdown) print raised and lowered at 70 % of the text size, the `sup` and `sub` keys of `styles` change their style, and a rich text model sets the same with `verticalAlign` on a `PdfRichTextRun`.
  - `fontSize: '70%'`, and `font-size: 70%` in a `<style>` block, set a share of the inherited font size, as in CSS; children inherit the points. A percentage on `PdfPage` or on SVG text fails with `PDF_TREE_INVALID`.
  - `width`, the margins, the paddings, `gap`, `rowGap` and `columnGap` take an `em` length such as `'1.5em'`, a share of the node's own font size; the `<style>` block takes it on the same keys, other keys still reject `em`.
  - The `PdfStyle` type now also accepts `position: 'static'`, two `gap` values and the transforms `scaleX()`, `scaleY()`, `translateX()`, `translateY()`, `skew()`, `skewX()` and `skewY()`, which a style object took at render time already.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add tagged PDF output for PDF/UA-1 and PDF/A-3a with the `tag`, `alt`, `decorative` and `header` props
  
  `conformance` on `PdfDocument` now takes `'PDF/UA-1'` and `'PDF/A-3a'` next to `'PDF/A-3b'`, or a list of them with at most one PDF/A level, such as `['PDF/A-3a', 'PDF/UA-1']`. Both levels write a structure tree in template order, which veraPDF validates. `tag` on `PdfText` marks headings (`h1` to `h6`) and paragraphs; `tag` on `PdfView` marks a `section`, `list`, `list-item`, `quote`, `caption` or `figure` (a figure view with `alt` holds its images, texts and caption as one figure); `alt` on `PdfImage` and `PdfSvg` describes the image; `decorative` makes a node an artifact that assistive technology skips. `header` on `PdfTableCell` makes a body cell the header of its row. Paragraphs, tables (header cells, column spans, a repeated header tagged once), links and images inside text are tagged without props, and `fixed` content is an artifact. A text with `textTransform` or `letterSpacing` carries its template text as `ActualText`, so assistive technology reads "From the managing director", not the painted capitals.
  
  A tagged document fails with `PDF_TREE_INVALID` and the source position when it has no `language` (and no `title` for PDF/UA-1), an image without `alt` or `decorative`, a first heading other than `h1` or a skipped heading level, a text in a standard font, a list item outside a list, a link in a `fixed` or `decorative` node, a `PdfNote`, a figure view without `alt`, a link, table or `tag` inside a figure outside its caption, or a table or `tag` inside a `PdfLink` around blocks (a link is inline content; put it inside the blocks). Each `PdfLink` is its own link element, also next to a link with the same `href`, and the boxes of `debug` are artifacts. `alt` on a `PdfView` without `tag="figure"` fails in every document. Without a tagged level the new props change nothing and the PDF keeps its bytes. The `conformance` error message now lists the three levels and "at most one PDF/A level". New exported types: `PdfTextTag` and `PdfViewTag`.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Add the style key `textWrap`: `'pretty'` avoids a very short last line and badly placed hyphens in a paragraph
  
  It is inherited. The line breaker then prefers lines that keep the last word whole and give the last line more than one short word, at the cost of slightly looser lines. `'wrap'`, the default, breaks as before.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change text to use only the fonts its `fontFamily` names and each font weight to need a registered face, and add the layout warning `PDF_GLYPH_MISSING`
  
  A character that the fonts of its text lack now shows as the `.notdef` glyph of the text's font, copies as U+FFFD and gives `PDF_GLYPH_MISSING` once per character, with its first page, code point and font family. Before, it was painted in Helvetica, and a character outside the BMP was split in two. Under a PDF/A or PDF/UA claim the render fails with `PDF_TREE_INVALID`, because both standards forbid that glyph. An emoji is drawn from the font that has it. A space, a tab, a bidi control character and other characters that draw nothing paint no glyph when the font lacks them, so they no longer fail a PDF/A or Factur-X render and bidi controls no longer show as visible marks such as "."; such a space keeps its width of 0.278 em. A letter with a combining mark that the font lacks shows the font's precomposed letter, such as "Å" for "A" and U+030A, and every line separator, paragraph separator and word joiner that the font lacks is removed.
  
  A font weight without a registered face now fails with `PDF_LAYOUT_ERROR`, as a missing style already did; the message names the node and lists the faces. Before, the closest registered weight painted the text, so `bold` with only a regular face registered printed regular text. A variable font paints each weight inside its `wght` axis at that weight, so one registration serves every weight on the axis; a weight outside the axis fails, and a variable font registered without `fontWeight` paints at 400. A CFF2 variable font (the usual `.otf` variable file) fails at build time with a `TypeError`; register the font's `.ttf` variable file, or one static `.otf` file per weight.
  
  Font fixes:
  
  - Font errors name the cause and the fix. A family that is not registered says to register it in `pdf.fonts` in `nuxt.config.ts`. A family without the asked style names the node, its source position and the faces the family has. When fonts are declared and `pdfs/fonts` does not exist, the module and `buildPdfRegistry` name the directory to create, and `buildPdfRegistry` skips a missing `pdfs/fonts` as the module does for a layer without one.
  - A `.ttf` or `.otf` file shorter than its 12-byte header fails with "Invalid PDF font" and the file name, and a font whose character map names glyphs that it does not have fails the build with the file name, the character and the glyph.
  - Text in a TrueType WOFF2 font is no longer invisible and no longer fails the render: Nuxt PDF decodes WOFF2 to TTF or OTF before it embeds the font. A WOFF2 file that is truncated, inconsistent or decodes to more than 20 MB fails with `PDF_ASSET_INVALID` at render time and with a `TypeError` that names the file at build time.
  - Letters no longer go missing when one server process renders several PDFs with the same embedded font ("Own" printed as "wn"): each render uses its own font store.
  - The ellipsis of a truncated text no longer copies as another character, such as a hyphen, when the font has no ellipsis.
  
  Migration: if a text relied on Helvetica for characters its registered font lacks, register a font that contains them and use it in `fontFamily`, or set those characters in a nested text with their own font.
  
  Migration: register a face for each weight your templates ask for, including 700 for rich text `strong` and headings, or change `fontWeight` to a registered weight.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change hyphenation to the style key `hyphens` and the document `language`, remove `hyphenationCallback` and add the layout warning `PDF_HYPHENATION_UNAVAILABLE`
  
  Words now split only at their soft hyphens (`&shy;`) by default. The inherited style key `hyphens: 'auto'` splits long words by the hyphenation patterns of the `language` of `PdfDocument` or `definePdf`: `de-AT` uses German patterns, `en-GB` British English ones. `language` only picks the patterns. Before, every text hyphenated with American English patterns. A language without patterns gives the warning `{ code: 'PDF_HYPHENATION_UNAVAILABLE', language }` once per render when a text has `hyphens: 'auto'`. The server loads the patterns of each language on its first render. `hyphenationCallback` is removed and no prop accepts a function. Custom split rules are not supported.
  
  Text between spaces that holds `@` or `://`, such as an e-mail address or a URL, gets no automatic hyphen. The hyphenation caches start empty after 10,000 different words, so they no longer grow with every new word a server lays out.
  
  Migration: to keep automatic hyphenation, set `language` on `PdfDocument` or in `definePdf`, such as `language="en"`, and `hyphens: 'auto'` on the page style, such as `<PdfPage :style="{ hyphens: 'auto' }">`. Then check the line and page breaks of documents with long words or narrow columns, and set `hyphens: 'manual'` on labels that must stay whole.
  
  Migration: `hyphenationCallback` is removed. Delete it: words stay whole unless the style sets `hyphens: 'auto'`.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change invalid values and content that rendered wrongly or silently into `PDF_TREE_INVALID` errors, and name the element in every tree validation message
  
  These values now fail: a negative `width`, `height`, minimum or maximum size, `flexBasis`, `flexGrow`, `flexShrink`, `gap`, padding, border width or radius, `fontSize` or `lineHeight`; a `fontSize` or `lineHeight` of 0 (it printed 12 pt and gave the normal line height; leave a text out with `v-if` to hide it); an `opacity` outside 0 to 1; a percentage `gap`; a `fontWeight` name such as `constructor`; a `bookmark` that is not a title or `{ title, expanded }`; a `title`, `author`, `subject`, `keywords`, `creator`, `producer` or `language` that is not a string; a `pdfVersion`, `pageLayout`, page `orientation`, SVG `strokeLinecap` or `strokeLinejoin` outside its listed values; `widows`, `orphans` or `maxLines` that are not positive whole numbers; a negative number in the `flex` shorthand; a `PdfLink` `hitSlop` that is not an object of `top`, `right`, `bottom` or `left` set to numbers of 0 or more; an SVG `fill`, `stroke` or `stopColor`, or the `fill` of SVG text, that is not a color (`none` also passes for a shape's `fill` and `stroke`); an SVG `d` or `points` that is not a string; an SVG `transform` operation not written in lower case, such as `Translate(10)`; and a `:style` value that the engine cannot read correctly, such as `fontSize: '1.2em'` (the text disappeared) or `'currentColor'` (painted black). Margins, insets, `letterSpacing` and transforms may still be negative.
  
  These templates now fail too:
  
  - Text or an element inside `PdfImage`, an SVG shape (`PdfPath`, `PdfRect`, `PdfCircle`, `PdfEllipse`, `PdfLine`, `PdfPolyline`, `PdfPolygon`) or `PdfStop`, such as `<PdfImage> cannot contain text.`, with the source position in development. Before, the content was dropped without a message. Whitespace and comments are not content.
  - `textTransform: 'upperfirst'`. It is not CSS, and the type did not include it. The message names `capitalize` and the difference.
  - `title` or `language` set both in `definePdf` and on `PdfDocument`; the message names both places. Before, the `definePdf` value silently replaced the `PdfDocument` prop. Now `resolveMetadata(props)` and `result.metadata` give the same value whenever `definePdf` sets it.
  - An unknown primitive from a render function, such as `h('FOO')`, fails with `PDF_TREE_INVALID` instead of `PDF_RENDER_ERROR`; the message stays `Unknown PDF primitive "FOO".`
  
  Messages now name the element and its `id`, such as `<PdfText id="intro">`, the prop or style key and the wrong value (cut at 40 characters, never a password or node text). A duplicate `id` names both elements and the id. A wrong `PdfPage` size given as width and height names the wrong part, such as `Got width -1.` or `Got height "0pt".`, and a page-flow prop on SVG text names the prop: `SVG <PdfText> does not accept the page-flow text prop "fixed".`
  
  Migration: correct each value the new error names. Where a negative size or padding moved an element, use 0 and a negative margin instead.
  
  Migration: remove the content from the leaf primitive, or put it next to the element.
  
  Migration: use `textTransform: 'capitalize'` to raise the first letter of every word, or write the first letter of the text in upper case.
  
  Migration: remove `title` or `language` from `PdfDocument` when `definePdf` sets it, or from `definePdf` when only the template has the data.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change `PdfLayoutWarning` into a union told apart by `code`, and add the layout warnings of this release
  
  `diagnostics.layoutWarnings` can hold `PDF_UNBREAKABLE_NODE_OVERFLOW` (unchanged), `PDF_TABLE_COLUMNS_TOO_NARROW`, `PDF_CONTENT_HIDDEN`, `PDF_FOOTNOTES_MOVED`, `PDF_GLYPH_MISSING`, `PDF_HYPHENATION_UNAVAILABLE` and `PDF_KEEP_IGNORED`; the render result docs list the fields of each.
  
  `PDF_CONTENT_HIDDEN` reports content that is cut off and not drawn: each text that keeps only the lines that fit its own `height` or `maxHeight`, or that of a view around it, with the number of lines not drawn, and each absolute node that reaches below the page end, with its lines and boxes there. A block that cannot split and is cut at the page end keeps only `PDF_UNBREAKABLE_NODE_OVERFLOW`, which now also reports such a block when the page shrank it to fit, with the height it needs.
  
  Migration: check `warning.code` before reading the fields; `nodeHeight` and `availableHeight` are only on `PDF_UNBREAKABLE_NODE_OVERFLOW`.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change `px` lengths to convert exactly at the page `dpi`, and percentage heights to resolve against the parent's height, and fix lengths and sizes that were read wrongly
  
  On a 96 dpi page, `'1px'` is 0.75 pt instead of 1 pt, and a `'0.5px'` border at 72 dpi is 0.5 pt instead of 1 pt, so hairlines no longer vanish or double; this applies in styles and in the page size. A page with a `dpi` other than 72 no longer shows larger or smaller than its size: the page writes no `UserUnit`, so `dpi` changes only `px` lengths, and `translateX(96px)` on a page with `dpi: 96` moves 72 points, as far as `width: '96px'` is wide.
  
  A percentage `height`, `minHeight` or `maxHeight` resolves against its parent's height inside its paddings and borders before layout, so every part of a node that breaks across pages keeps the same height, and a page child's `maxHeight` now limits it. A percentage in a parent without a height fails with `PDF_TREE_INVALID`; before, it took the height of an ancestor further up.
  
  Fixes:
  
  - Lengths and page sizes written as `.5%`, `'+0'`, `'0e1'`, `1e2pt` or `100PT` are read as written. Before, `.5%` was read as `5%`, `'+0'` and `'0e1'` failed with `unsupported number: NaN`, and such page sizes failed the layout.
  - `flexShrink: 0` and `flex: 'none'` keep a box at its size; before, the box shrank as with `flexShrink: 1`.
  - An absolutely positioned `<PdfText>`, `<PdfImage>` or `<PdfSvg>` without a width gets its size, and an image without a width keeps its aspect ratio, also in a row with only a height. A node without a width inside a row gets the same size as in a column, instead of no size or a failed render.
  
  Migration: where a length must stay a whole number of points, write it in points.
  
  Migration: give the parent of a node with a percentage height a `height` in points, or give the node its height in points.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change line breaking to keep natural spacing, end ragged lines more evenly and follow the Unicode line breaking rules
  
  Each line now holds only the words that fit at their natural width, a hyphenated line ends inside its box, and justified text only stretches its spaces; before, a line could hold more text than fit and its letters and spaces were pressed together. Left, right and centered text chooses its breaks as TeX's ragged-right setting does: a line may end short, and a word splits with a hyphen only when that avoids a much shorter line. Lines break by the Unicode rules (UAX [#14](https://github.com/lupinum-dev/nuxt-pdf/issues/14)): also between Chinese or Japanese characters, after a hyphen or a slash (only when it gives more even lines) and at a zero-width space; never at a no-break space or before closing punctuation such as `!`; a line or paragraph separator (U+2028, U+2029) ends the line. A word wider than its box keeps its width and continues past the box. The package adds the dependency `linebreak` 1.1.0.
  
  Text layout fixes:
  
  - A word whose parts have different styles, links or fonts with no space between them (`un<b>believ</b>able`) hyphenates as one word. A line no longer breaks between two runs with no space between, and a word before two or more spaces, before a line break or next to an inline image gets no hyphen at a line end.
  - Long paragraphs lay out in time in proportion to their length, not to its square, with the same pages.
  - The spaces at both ends of a paragraph, which a template gives when the content is on its own line, take no room in line breaking: right-aligned and centered text no longer sits a space off, an underline or strike-through no longer starts a space too far right, and a text without a width that wraps takes the full width it is offered, as in CSS.
  - A text that a row shrinks is laid out again in the narrower width, and a text whose `minWidth` is wider than its lines is laid out in that width, so its lines no longer run past its box or keep the alignment of another width.
  - Arabic letters that a font draws as more than one glyph, such as the dots of ب, ي and ة, are drawn where the font puts them, and a ligature such as "ffi" in a line with right-to-left text is no longer left out. A wrapped line that starts with such a letter no longer fails with an untyped `TypeError`. Copy and search in viewers built on pdf.js, such as Firefox, can give control characters and a changed word order for such fonts; Poppler-based tools read the text right.
  - The underline of a nested text keeps the position and thickness of the text that sets it, so it stays one line under text of another size.
  
  Migration: line breaks can move, so a paragraph can get one more line and a document one more page. Check the line and page breaks of documents with long paragraphs, narrow columns or narrow table cells, and of words after a hyphen such as `e-mail`. Put a word joiner (`&[#8288](https://github.com/lupinum-dev/nuxt-pdf/issues/8288);`) after a hyphen that must not break.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change `lineHeight` to work as in CSS: a unitless value is a factor of each text's own font size, and the extra space goes half above and half below the glyphs
  
  Before, a unitless `lineHeight` became points where it was set, from that element's own `fontSize` or 18 pt when it had none, and its children inherited those points. A `lineHeight: 1.4` on a page made 25.2 pt lines for 10 pt body text and too tight lines for a larger heading. Now each text multiplies the factor by its own font size. A `lineHeight: '150%'` on an element without its own `fontSize` gave 27 pt lines whatever size it inherited; it now gives 1.5 times the inherited size, and children inherit those points. A length still sets points where it is written.
  
  Before, all space that a line height adds to the font's glyph height was below the glyphs, so text sat high in its line, and a line height below the font's ascent drew the glyphs below their line (CJK and Arabic text with `lineHeight: 1`). The background of a nested `PdfText` now covers its glyph height, not the whole line. This half of the change moves no line or page break.
  
  Migration: text under an ancestor with a unitless `lineHeight` and no `fontSize` of its own gets tighter lines, and larger text inside gets more space, so pages can break differently. To keep a fixed line height, write it in points (`lineHeight: '14pt'`) or set it on each text.
  
  Migration: text with a `lineHeight` moves down by half the extra space in each line (4.5 pt for 10 pt Helvetica with `lineHeight: 2`), or up when the line height is below the glyph height. Check text in boxes with a set height, and add a top padding where text must sit lower.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change `PdfLink` to accept only `#id` and absolute `http:`, `https:`, `mailto:` and `tel:` URLs as `href`, and fix link areas, link destinations and bookmarks
  
  Any other `href` fails with `PDF_TREE_INVALID` and the message names it. Link targets often come from data, so a PDF no longer carries a `javascript:`, `file:` or `data:` URI from a template. A `PdfLink` whose target id is missing names the element, the `href` value and the id to add.
  
  Fixes:
  
  - The link area of an inline link covers the link's glyphs, from their ascent to their descent. Before, in a text whose line height is larger than the font's, it reached up into the line above, where a click could open the wrong link.
  - A link inside Arabic or Hebrew text draws its own glyphs, not those of other characters, and its link area covers them.
  - A block `PdfLink` that ends just above a page end no longer adds an empty, zero-height link area on the next page.
  - A `bookmark` or an `id` on an element inside another element points at the element on the page, not above and left of it, and a link to the `id` of a nested `PdfText` has a destination, at the line where the nested text starts.
  - A node that splits across pages has one outline entry, on the page where it starts, and a bookmark on a container whose first content moves to the next page points to the page where that content starts.
  
  Migration: replace a relative `href` with an absolute URL, and remove links with other schemes or print them as text.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change `pdf.limits` to seven options, fail module setup on an unknown key, and check the range of every time limit
  
  The options of `pdf.limits` are `timeoutMs`, `maxPages`, `maxNodes`, `maxTotalImageBytes`, `maxTotalImagePixels`, `maxRemoteRequests` and the new `maxTotalAttachmentBytes`; `markdownTimeoutMs` is the time limit of Markdown parsing. Each removed key fails module setup with a message that says what to set instead. Remote requests run at most four at a time.
  
  An unknown key in the `pdf` options fails module setup with a `TypeError` that names the key and the known keys `fonts`, `limits` and `remote`. An unknown key named like an object member, such as `toString`, fails like any other.
  
  `pdf.limits.timeoutMs`, `pdf.limits.markdownTimeoutMs`, `pdf.remote.timeoutMs` and the `timeoutMs` of `parseRichTextMarkdown` must be whole numbers from 1 to 2,147,483,647 ms, the longest wait a Node timer allows. A larger render limit used to fail every render after 1 ms; a larger `pdf.remote.timeoutMs` used to work, because the render time bounds each request. The other `pdf.limits` fields keep their range (1 to `Number.MAX_SAFE_INTEGER`). Every limit error names the option and the allowed range, and the time limit error always names `pdf.limits.timeoutMs`.
  
  Migration: `pdf.limits` has no per-image caps any more. Remove `maxImageBytes` and `maxImagePixels`; `maxTotalImageBytes` (default 32 MiB) and `maxTotalImagePixels` (default 100,000,000) keep their meaning, the budget for all images of one render, so keep them or set them to the budget of a whole document. Remove `maxTreeDepth`, `maxTextCharacters`, `maxImages`, `maxRemoteConcurrency` and `maxOutputBytes`.
  
  Migration: correct or remove the unknown key in `pdf` that the error names.
  
  Migration: set each time limit to 2,147,483,647 or less. The render time limit bounds remote requests anyway, so `pdf.remote.timeoutMs` never needs to be larger than `pdf.limits.timeoutMs`.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change every color-valued style key and prop to take the same color forms, painted exactly as written
  
  Border colors and the SVG `fill`, `stroke` and `stopColor` now take what backgrounds and text take: hex with alpha, `rgb()`, `hsl()`, `hwb()`, color names in any case and `transparent`. Before, a border or SVG color with alpha, `transparent`, `hwb()` or an upper-case name failed. A color's alpha now multiplies `opacity`, as in CSS: a background of `rgba(0, 0, 0, 0.5)` under `opacity: 0.5` paints at 25 %, where it took the lower of the two (50 %), and a text color with alpha is no longer replaced by the text's `opacity`. `rgba(255, 0, 0, 0.5)` writes an opacity of 0.5, not 128/255. `hsl()` converts fractional values as written (`hsl(0, 100%, 50.4%)` paints `#FF0202`, not `#FF0000`), and a channel half way between two whole values rounds up (`hsl(350, 60%, 75%)` paints `#E699A6`, not `#E599A6`). An `hwb()` color without a hue, and an `hsl()` color whose hue runs into its saturation, fail with `PDF_TREE_INVALID` instead of painting a wrong color. A form field color with alpha fails with `PDF_TREE_INVALID`, because a field draws its colors without alpha.
  
  Migration: a background or text whose color has alpha and whose `opacity` is below 1 paints lighter; raise the alpha or the opacity to keep the old look. Give form fields opaque colors.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change rendering to the package's own engine, which lays out PDFs from plain data in worker threads, and remove the `@react-pdf/*` dependencies
  
  Layout runs in a pool of worker threads, and `pdf.limits.timeoutMs` stops a long layout. A Nitro preset that bundles the server into one file renders in-process and logs a build warning; there the deadline is checked between engine stages and once per page. A worker is replaced after 200 renders, and an idle worker that fails leaves the pool without stopping the server. A template that changes reactive state after it rendered (a timer, a late promise) no longer changes the PDF, because the tree is taken and the Vue app unmounted before the first await.
  
  The package has its own PDF writer, painter, layout and text layout. The bytes of every document change; the pages look the same and give the same text. Two renders of one document with the same `creationDate` write the same bytes, also when several renders run at the same time: the font subset names and the file ID come from the content. Code that compares rendered bytes with a stored file needs a new stored file. An image that appears on several pages, such as a logo in a `fixed` header, is embedded once per document, not once per page. Text layout shapes each repeated string once per render, so documents with repeated figures, such as invoice tables, render faster.
  
  Dependencies: `@react-pdf/pdfkit`, `@react-pdf/render`, `@react-pdf/layout`, `@react-pdf/font` and `@react-pdf/primitives`, and the packages only they needed, are no longer installed; the package installs `fontkit`, `yoga-layout`, `hyphen`, `bidi-js` and `unicode-properties` directly. `typescript` and `vue-tsc` change from dependencies to optional peer dependencies, and `h3` uses a caret range, so it shares Nuxt's copy.
  
  Migration: a `ref` or other non-plain value inside a style or prop fails with `PDF_TREE_INVALID`. Pass plain values: a style object built in `<script setup>` uses `{ color: color.value }`, not `{ color }` with a `ref`.
  
  Migration: projects that call `buildPdfRegistry()` from `@lupinum/nuxt-pdf/build` must install `typescript` and `vue-tsc` (`pnpm add -D typescript vue-tsc`); without them the build stops with an error that names the missing package. Nuxt projects that only use the module need nothing new.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change page numbers from callbacks to the components `PdfPageNumber`, `PdfPageCount` and `PdfPageRef`, and add `pages` on `fixed` nodes
  
  Page numbers are components inside a `PdfText`: `<PdfText fixed>Page <PdfPageNumber /> of <PdfPageCount /></PdfText>`. `<PdfPageRef to="id" />` prints the page of a destination, resolved after layout. `pages` (`'all'`, `'first'`, `'continuation'` or `'not-last'`) on a `fixed` `PdfView` or `PdfText` limits the pages of its parent where it appears. New exported types: `PdfPageNumberProps`, `PdfPageCountProps`, `PdfPageRefProps` and `PdfFixedPages`. The removed `render` prop, `usePdfPageNumbers()` and a page token directly in `PdfLink` or `PdfView` fail with a hint to their replacement. In a template, the removed props fail the build, and one error lists every occurrence of the file with its line and column.
  
  A text with a page token uses its `lineHeight` and keeps the underline or strike it inherits, and when it is longer than a page it splits over pages and columns like any text, each part with the values of its page. A page number or count keeps room for the digits of the page count, each as wide as the font's widest digit, and the number is painted into that room, also at its visual place in a right-to-left line, so it never moves a line or a page break. A `'first'` or `'continuation'` node takes room only on the pages where it shows; a `'not-last'` node takes room on every page of its parent and leaves it empty on the last.
  
  Migration: the `render` prop of `PdfText` is removed. Put `<PdfPageNumber />` and `<PdfPageCount />` inside a `fixed` `PdfText`: `<PdfText fixed>Page <PdfPageNumber /> of <PdfPageCount /></PdfText>`. A `PdfText` inside a `fixed` `PdfView` (a footer row) also works; it needs no `fixed` of its own.
  
  Migration: a page token is a component, not a value. Where a `render` callback built the whole line in JavaScript, keep the computed part in `{{ }}` and put the token after it: `{{ parts.join(' · ') }} · Page <PdfPageNumber />`. A token in a link goes into a text inside the link, with the link outside any other text: `<PdfLink><PdfText>Page <PdfPageNumber /></PdfText></PdfLink>`.
  
  Migration: a `render` callback that hides content on some pages becomes `pages` on the `fixed` text. For a header hidden on page 1 (`:render="({ pageNumber }) => pageNumber > 1 ? … : ''"`), write `<PdfText fixed pages="continuation">{{ title }} · <PdfPageNumber /></PdfText>`.
  
  Migration: `usePdfPageNumbers()` is removed. Print the page of a destination with `<PdfPageRef to="id" />` inside a `PdfText`: `<PdfText>Results <PdfPageRef to="results" /></PdfText>`.
  
  Migration: the build names the file, line and column of a removed prop. A render error, such as invalid nesting, carries the line only in `nuxt dev`; elsewhere (a production server, `renderPdfSfc` in tests) it names the template file. Run `nuxt dev` and open the template in the `/_pdf` preview to see the line.
  
  Migration: the error for page numbers that do not settle within `maxPasses` starts with "Page numbers did not stabilize" and shows the facts of the last pass. Update code that matches the old "Table-of-contents page numbers" text.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Change how documents break into pages: each page holds the content that its measured height fits, and a layout that pagination cannot print right fails with a typed error
  
  A page that would print wrong fails with `PDF_RENDER_ERROR`. Such an error is a bug in Nuxt PDF; please report it with the template. A view, text or column container with a `height` or `maxHeight` moves whole to the next page when it crosses the page end and fits the content area; a higher one splits, and with `maxHeight` its parts keep its height in total. An absolute node takes no room and prints with the first part of its parent, or with the last part when `bottom` alone places it; in a row that breaks, the same holds for the row's parts. An absolute node without `top` and `bottom` under `justifyContent` `center`, `space-around` or `space-evenly` prints centered in the first part of its parent. A relative `top` or `bottom` moves the node in every part, not the content around it. `flexGrow` outside a row and `justifyContent` on a column or page share the room that each page leaves. A row cell with `alignSelf` or `alignItems` other than `stretch` breaks where its place in the whole row puts its lines, and each part of the row aligns it again. A `wrap={false}` page beside pages that split stays one page, with its own page number and the total. `fixed={false}` works as its default: such a node follows `break` and `wrap={false}` like any other.
  
  A node's own bottom margin never moves it to the next page: a block that fits on the page or in a column stays there and loses its bottom margin at the break, as in CSS, instead of moving and leaving the space empty. With `minPresenceAhead` the margin still counts. A view whose first page would hold only its `fixed` children, such as a repeated header alone at the page bottom, starts on the next page.
  
  These layouts now fail instead of printing wrong:
  
  - A `PdfPage` with `flexWrap` lost lines when its content passed the page end, and a wrapping view with a height higher than a page wrapped its children into other lines on each page. Both fail with a typed error. A column without a height keeps one flex line, so `flexWrap` changes nothing in how it breaks.
  - A row with `flexWrap` breaks between its flex lines, and a line that crosses the page end splits as a row; the rest of a split line starts at the page top without the row gap, and an absolute child without insets keeps its place in the whole row. A `fixed` item in such a row fails with `PDF_LAYOUT_ERROR` when the row breaks.
  - A `fixed` node between flow content, on a page or in a view, fails with `PDF_LAYOUT_ERROR`, also in a one-page document. On a page that ended before such a node, the content of that page was squeezed to make room for it, and its lines overlapped. A fixed cell of a row, and a fixed node inside a `fixed` or `wrap={false}` view, keep working.
  - A `break` that cannot start a page fails with `PDF_TREE_INVALID`: inside a row (`flexDirection` `row` or `row-reverse`), inside a table row or cell, inside a `fixed` node or inside a node with `wrap={false}`, where it was ignored without a message. The message names the element, the ancestor that prevents the break and what to do. A `break` on the row, the table row or the `wrap={false}` node itself still works, and a `break` inside a view that fits on the page now starts a new page; before, it was ignored.
  
  Migration: remove `flexWrap` from a `PdfPage`, and give a wrapping view a height that fits on a page, or none. For text in columns, use a `PdfView` with `columnCount`; for a grid, use a `PdfView` with `flexDirection: 'row'` and `flexWrap`.
  
  Migration: put a `fixed` item of a wrapping row before the row, in a `PdfView` that holds both.
  
  Migration: move a fixed node before the flow for a header, or after it for a footer.
  
  Migration: move each `break` that cannot start a page to the row or `PdfTableRow` that holds the node, remove `wrap={false}` from the ancestor, or remove the `break`.
  
  Migration: a view whose first page would hold only its `fixed` children starts on the next page. Check page breaks of views with `fixed` children.

### Patch Changes

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix the page builder error for an empty view with padding or a border at the end of a page or column
  
  A view with no content inside whose top padding and border do not fit the room left now moves whole to the next page or column. On a page with footnotes, the top edges of such a view at the page or column end now count as content of that page. Both cases failed before with "the layout of page N differs from the builder's sums".

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix images and SVGs that drew over their border, in the wrong place or not at all
  
  - An image or SVG is drawn inside its border and padding; before, an SVG's view box was scaled to the whole box and ran past its right and bottom edges. A `PdfText` with a border width starts its lines inside the border.
  - An image that the PDF cannot show fails with `PDF_ASSET_INVALID` instead of drawing nothing or a broken image: bytes that do not decode as an image or decode without a size, a palette PNG without a palette, a JPEG with two frame headers, a JPEG with a component count other than 1, 3 or 4, and a `PdfImage` whose source was not admitted.
  - An image higher than the page with a margin of `'auto'` or `'0%'` is scaled to the page instead of drawn 0 pt high.
  - A repeated remote image URL counts once toward `maxTotalImageBytes` and `maxTotalImagePixels`. An image with request options is refused also when the same URL appears in another image.
  - SVG clip paths clip shapes with string coordinates (`x="10"`), which clipped nothing, and resolve lengths such as `width="50%"`, which failed the render, like the lengths of drawn shapes.
  - A radial SVG gradient with a focal point (`fx`, `fy`) starts at the focus, and a gradient fill no longer writes a fill operator without a path.
  - An SVG `viewBox` with spaces around its numbers is no longer ignored.
  - The `PdfObjectFit` type has `fill`, `none` and `scale-down` next to `contain` and `cover`, the values the runtime already accepted.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix a heading that ends a view with a border or padding: it now moves with the content after the view when only the view's bottom padding and border cross the page end

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix the outline order of bookmarks that paint out of source order: the outline now lists siblings in source order
  
  Before, an absolute child placed by `bottom` in a view that breaks across pages printed on the view's last page and came after the bookmarks of the pages before it.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix page breaks that lost or cut content, squeezed lines, added empty pages or ran until the time limit
  
  - Text is no longer lost at a page end: in a box with top padding inside another box, as the last line of a text with a top padding or border (such as a table cell), or in a text with fewer lines than `orphans`, which now moves to the next page whole.
  - A `break` on the first element of a page no longer adds an empty page before it. A box that ends less than 0.001 pt past the page end stays on its page. A view whose content ends on a page, and of which only the bottom padding, border or margin crosses the page end, adds no empty part (or only its fixed children, such as a table header) to the next page.
  - Lines are no longer squeezed: on a page with a page number, above a trailing `fixed` node (such as a `fixed` row written after the rows of a table, for which the flow now breaks early enough), on a page with `flexDirection: 'column-reverse'` and a fixed node, and in a `PdfText` with a `minHeight` that breaks, whose next part keeps the rest of the `minHeight`, as a view does. A text with a page number that starts at a page end is painted once.
  - The parts of a box that pagination splits lose the edges the split removes: the lines that continue on the next page no longer start below the top padding, and the part before no longer keeps the bottom padding and margin. A view with a percentage `minHeight` near the page end splits there, and its next part keeps the rest.
  - A node that cannot split in a row that splits, such as an image, an SVG or a `wrap={false}` view, is drawn once at its own size: it moves to the next page or, when it is higher than the page, stays on its own page. A row whose first cell with content does not fit moves whole, so its later cells no longer start a page before the first one.
  - A view around a node no longer changes where the node starts on the next page: a text that `orphans` moves keeps its top margin, and a node inside a view whose bottom margin does not fit moves to the next page. After an automatic page break, a negative top margin pulls a node no higher than the top of the content area.
  - An absolute node that `top` places below the first page of its parent prints on the page where its offset lands, and percentage insets and offsets take the whole parent's height. A full-page absolute background, such as an SVG a little higher than the page, prints on the page of the content, with no `PDF_UNBREAKABLE_NODE_OVERFLOW` warning, and a box exactly as high as the content area gives no warning either.
  - A `fixed` node declared after a block that cannot split and is higher than the page, such as a footer written last, also repeats on that page. A row with a `fixed` node repeats it beside the row's content on each of its pages.
  - A document with a `PdfNote` in the flow breaks pages by the same rules as every other document.
  - Pagination that cannot finish fails at once instead of running until the time limit or out of memory: two pages in a row that take no content fail with `PDF_LAYOUT_ERROR` ("Pagination cannot end"); `fixed` content at least as high as the content area fails with `PDF_LAYOUT_ERROR` and names the node, its height and the room on the page; `limits.maxPages` stops pagination as it starts the first page past the limit; a text whose first lines are higher than the page keeps at least one line on each page; and builds that render in-process check the time limit once per page.
  - Long documents render faster and with less memory, with the same pages: pagination lays out each rest of a page only down to one page below its end, and long views with a `minHeight` no longer take time that grows with the square of their length.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix a row that left a cell alone at a page or column end: the row now moves whole when one of its cells moves after the break by its own rules, such as a text whose orphans or widows do not fit

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix the test helpers of `@lupinum/nuxt-pdf/test` for missing files, Windows and the standard PDF fonts, and add pixel counts to snapshot failures
  
  - `loadPdfSfc` and `renderPdfSfc` fail for a missing template file with `PDF SFC file not found:` and the absolute path, not with a build or fonts-root error. On Windows they load the template; before, its absolute path was treated as a package import and nothing loaded.
  - `rasterizePdf` and `comparePdfSnapshot` draw the standard PDF fonts (Helvetica, Times, Courier) with the font files of the installed `pdfjs-dist`, not with a substitute face such as a serif on Linux. Snapshots of pages with standard-font text change once. Review them and update the baselines.
  - The `comparePdfSnapshot` error message gives the changed pixel count, its share of the page and the largest channel difference of each failed page.

- [#102](https://github.com/lupinum-dev/nuxt-pdf/pull/102) [`102e5c2`](https://github.com/lupinum-dev/nuxt-pdf/commit/102e5c29a7fc717a5df68a64b6deaba153a49140) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix a word joiner (U+2060) in a font without a glyph for it: it now keeps the text around it on one line
  
  Before, it was removed, so a page range like `201–⁠216` could still break after the en dash. It still takes no room and paints nothing.

- [#68](https://github.com/lupinum-dev/nuxt-pdf/pull/68) [`11d711a`](https://github.com/lupinum-dev/nuxt-pdf/commit/11d711ac83c69d3f468fb7983a15075398fa100e) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix `renderPdfSfc()` to use the fonts from the application's Nuxt configuration, including inherited layers, when the test passes no `fonts` option.

## 0.4.0-beta.6

### Patch Changes

- [#68](https://github.com/lupinum-dev/nuxt-pdf/pull/68) [`11d711a`](https://github.com/lupinum-dev/nuxt-pdf/commit/11d711ac83c69d3f468fb7983a15075398fa100e) Thanks [@Mat4m0](https://github.com/Mat4m0)! - Fix `renderPdfSfc()` to use the fonts from the application's Nuxt configuration, including inherited layers, when the test passes no `fonts` option.

## 0.4.0-beta.5

[compare changes](https://github.com/lupinum-dev/nuxt-pdf/compare/v0.4.0-beta.4...0.4.0-beta.5)

### Added

- **docs:** Ship versioned package guidance ([ca81a32](https://github.com/lupinum-dev/nuxt-pdf/commit/ca81a32))

### Fixed

- **deps:** Clear workspace advisories and update Vitest ([#59](https://github.com/lupinum-dev/nuxt-pdf/pull/59))

## 0.4.0-beta.4

[compare changes](https://github.com/lupinum-dev/nuxt-pdf/compare/v0.4.0-beta.3...0.4.0-beta.4)

### Fixed

- **deps:** Enforce quarantine in package consumers ([#48](https://github.com/lupinum-dev/nuxt-pdf/pull/48))
- **assets:** Revalidate disk images across renders ([#49](https://github.com/lupinum-dev/nuxt-pdf/pull/49))
- **dev:** Export registered PDF component guards ([#50](https://github.com/lupinum-dev/nuxt-pdf/pull/50))
- **preview:** Rebuild watched templates before refreshing ([#51](https://github.com/lupinum-dev/nuxt-pdf/pull/51))
- **release:** Bind package evidence to its source graph ([#52](https://github.com/lupinum-dev/nuxt-pdf/pull/52))

### Maintenance

- **maintenance:** Verify PDF commands without repeated work ([#53](https://github.com/lupinum-dev/nuxt-pdf/pull/53))

### Tests

- **compatibility:** Verify declared PDF consumer versions ([#54](https://github.com/lupinum-dev/nuxt-pdf/pull/54))
- **assets:** Describe per-render disk validation ([#55](https://github.com/lupinum-dev/nuxt-pdf/pull/55))
- **production:** Tolerate fixture text whitespace ([#56](https://github.com/lupinum-dev/nuxt-pdf/pull/56))

## 0.4.0-beta.3 - 2026-09-03

### Added

- Add a standalone registry build and Node production runtime entry. Reuse the
  existing PDF compiler, embedded resource admission, and rendering engine.
- Emit backend-consumable TypeScript declarations without requiring Vue source
  or a Vue type checker during backend compilation.

### Fixed

- Keep the registry documentation example compatible with strict Markdown style
  validation and update vulnerable documentation parser dependencies.
- Prepare the package build export before clean-checkout type checking.

## 0.4.0-beta.2 - 2026-08-27

[compare changes](https://github.com/lupinum-dev/nuxt-pdf/compare/v0.4.0-beta.1...v0.4.0-beta.2)

### Added

- **fonts:** Support WOFF2 assets ([ad50390](https://github.com/lupinum-dev/nuxt-pdf/commit/ad50390))
- **diagnostics:** Explain unbreakable layout overflow ([a5ff0b7](https://github.com/lupinum-dev/nuxt-pdf/commit/a5ff0b7))

### Fixed

- **ci:** Harden on-demand Vercel reporting ([#35](https://github.com/lupinum-dev/nuxt-pdf/pull/35))
- **release:** Repair from certified source evidence ([#36](https://github.com/lupinum-dev/nuxt-pdf/pull/36))
- **release:** Separate publication from repair ([#37](https://github.com/lupinum-dev/nuxt-pdf/pull/37))
- **types:** Expose PDF authoring globals ([c427310](https://github.com/lupinum-dev/nuxt-pdf/commit/c427310))

### CI

- **vercel:** Cut library preview build usage ([#34](https://github.com/lupinum-dev/nuxt-pdf/pull/34))

## 0.4.0-beta.1 - 2026-08-22

### Added

- Add strict PDF primitive stubs so invalid props fail during authoring instead
  of reaching the renderer.
- Add safer local and remote image admission, configured-font validation, and
  clearer development preview diagnostics.
- Add source-derived documentation checks for primitive props, error codes,
  page sizes, render limits, public exports, routes, and complete examples.

### Changed

- Rebuild the documentation around a first-render tutorial, focused task
  guides, complete API reference, production guidance, and compatibility
  evidence.
- Expand the playground with reusable invoice components, production document
  recipes, and stronger preview scenarios.
- Refresh the documentation design with stable Ginko packages and the Nuxt
  visual language.

### Fixed

- Keep release workflows tied to the exact verified artifact and independent
  of unnecessary GitHub tokens.
- Build documentation when no previous Vercel deployment baseline exists.
- Prepare Nuxt-generated types before clean package and documentation builds.

## 0.3.1 - 2026-08-13

### Fixed

- Prepare the Nuxt type files before clean package and documentation builds.
- Normalize compiler and package paths on Windows.
- Preserve literal title markers in public documentation.

### Changed

- Move the package, repository, documentation, contribution, and support
  surfaces to the shared Lupinum standard.
- Update the documentation site to Ginko Content `0.4.0-rc.2` and Ginko Docs
  `0.3.0-rc.5`.
- Add privacy-friendly Plausible analytics and page feedback to the
  documentation site.
- Stabilize the table-of-contents raster evidence across supported runners.

### Security

- Replace source publishing with a protected workflow that certifies one
  immutable tarball, publishes it through npm trusted publishing with
  provenance, and creates the matching GitHub release.
- Add full dependency audits, CodeQL, package previews, and explicit
  repository policy checks.

## 0.3.0 - 2026-08-11

### Added

- Public font configuration types (`PdfFontDeclaration`, `PdfFontStyle`,
  `PdfFontWeight`, and `PdfFontWeightName`) are now exported from the package
  root instead of leaking through a private server implementation path.
- `PdfLimitsOptions` is now a named package-root export backed by the same
  canonical option shape used by the Nuxt module.
- `RemoteAssetOptions` is now a named package-root export for callers that
  share remote-image policy between Nuxt configuration and test helpers.
- One canonical `pdf.limits` budget covering tree nodes/depth/text, pages,
  image count/source bytes/decoded pixels, remote request count/concurrency,
  the whole-render deadline, and completed output bytes.
- Structural PNG/JPEG dimension validation before engine admission, aggregate
  per-render image accounting, atomic output-cap failure, and fatal sibling
  request cancellation.
- Structural SFNT table-directory validation for local TTF/OTF files plus mixed
  20-render concurrency, 100 sequential-render, and 100-page isolation suites.
- Immutable resolved render metadata, development-only preview sidecars, stale
  preview state after render failures, and automatic SFC preview refresh.
- Normalized PDF text-run geometry and complete raster failure artifacts with
  expected, actual, diff, and JSON metrics for every changed page.
- One-tarball npm/pnpm consumer verification, pinned CI/release workflows,
  CycloneDX SBOM and checksum generation, and registry post-publish smoke tests.
- Safe registered-font-face diagnostics and an international typography
  calibration fixture that classifies CJK, bidi text, combining marks, variable
  fonts, emoji, fallback, and hyphenation from semantic and raster evidence.
- Scope-aware Vue Composition API and `usePdfPageNumbers` auto-imports inside
  PDF SFCs, without pretending that the isolated renderer has Nuxt app context.

### Changed

- Failed Vue mounts are transactional, component effects are always disposed,
  and unhandled production errors fail the render instead of returning an
  incomplete PDF.
- PDF SFC compilation rejects async setup, top-level `await`, `Teleport`, and
  `v-show` with targeted diagnostics; unsupported PDF styles fail closed.
- Generated registry and test-helper types expose authored component props
  instead of Vue framework props, and misplaced `definePdf()` calls fail with a
  focused runtime explanation.
- Script-setup source maps now compose the Vue compiler, auto-import, and
  TypeScript transforms back to the original `.vue` source.
- Nuxt discovery honors `.nuxtignore` and configured ignore rules. Structural
  PDF/component changes and embedded image/font changes restart Nuxt so the
  registry, declarations, and bundled resources cannot become stale.
- Preview HMR derives its Vite client path from `app.baseURL` and
  `app.buildAssetsDir`; project and layer resource precedence is covered by
  integration tests.
- Documentation now states the Node runtime-core lifecycle, synchronous
  authoring contract, isolated Vue app boundary, and PDF-specific styling model.

### Breaking changes

- `renderPdfTemplate` options now mirror user-facing `pdf.remote` and
  `pdf.limits` configuration. Generated asset maps, embedded font descriptors,
  and template attribution fields are internal. `renderPdfSfc` additionally
  accepts `pdf.fonts` declarations and always infers the application root from
  the `pdfs/*.vue` path; its `rootDir` override is removed.
- Root render props are now limited to props authored by the Vue component;
  renderer-owned `class`, `style`, VNode, and reserved props are no longer
  accepted by the generated registry or `renderPdfTemplate`.
- Previously unsupported async components, top-level `await`, `Teleport`,
  `v-show`, and unrecognized style properties now fail explicitly instead of
  being silently omitted or admitted as no-ops.
- Template keys now use one slash-separated vocabulary everywhere. A nested
  template such as `pdfs/reports/monthly.vue` is registered as
  `pdf['reports/monthly']`; camel-cased aliases such as `pdf.reportsMonthly`
  are removed.
- The inert `diagnostics.warnings` field and preview warning plumbing are
  removed. Render failures remain typed errors; diagnostics report only
  measured facts about a completed render.
- `pdf.remote` now permits images only and contains only `allow` plus
  `timeoutMs`. Move former `maxImageBytes` configuration to
  `pdf.limits.maxImageBytes`; remote fonts must become local `pdfs/fonts`
  inputs.
- Allowlist entries must be exact `https://host/path/` prefixes. Wildcard hosts
  and prefixes without a trailing slash are rejected. Redirects are capped at
  three hops.

## 0.2.0

The contract widens from 0.1.0's core layout primitives to vector graphics, a
table of contents, internal links, bookmarks, opt-in remote resources, shipped
testing utilities, and enforced render limits — each backed by an executable
conformance fixture. Everything is additive: no 0.1.0 public API changed.

### Added

- **SVG drawing primitives.** `PdfSvg`, `PdfG`, `PdfPath`, `PdfRect`,
  `PdfCircle`, `PdfEllipse`, `PdfLine`, `PdfPolyline`, `PdfPolygon`, `PdfDefs`,
  `PdfClipPath`, `PdfLinearGradient`, `PdfRadialGradient`, `PdfStop`, and
  `PdfTspan`, with enforced nesting rules and `url(#id)` def references. Verified
  by a paired React/Vue raster fixture.
- **Table of contents via `usePdfPageNumbers()`.** An auto-imported composable
  returning a readonly, reactive `id → 1-based page` map. Reading it activates a
  fixed-point multi-pass layout that converges (an ordinary TOC settles in two
  passes); a document whose geometry depends on the numbers it prints fails
  closed with `PDF_LIMIT_EXCEEDED`.
- **Internal `#id` links and bookmarks.** Any primitive `id` becomes a named
  destination reachable with `<PdfLink src="#id">`; a `bookmark` prop builds a
  nested PDF outline following the component tree. Internal links stay
  single-pass (they resolve by name).
- **Opt-in remote images and fonts.** Off by default. `pdf.remote.allow`
  configures an explicit `https`-only host + path-prefix allowlist enforced by
  the module (never the engine) with per-hop redirect re-checks, byte caps,
  signature validation, and timeouts; admitted bytes take the same embedded path
  as local assets.
- **`@lupinum/nuxt-pdf/test` utilities.** The helpers this package is tested with
  now ship: `renderPdfTemplate`, `parsePdf`, `expectPdf`, `rasterizePdf`, and
  `comparePdfSnapshot` (reviewed-baseline policy). `pdfjs-dist` and
  `@napi-rs/canvas` are new **optional** peer dependencies, loaded lazily only by
  this entry.
- **Render limits.** Every render is bounded by `pdf.limits.maxPages` (default
  2000) and `pdf.limits.timeoutMs` (default 30000), validated at setup and
  enforced on both the single- and multi-pass paths; breaches fail with
  `PDF_LIMIT_EXCEEDED`. Defaults apply even with no `pdf.limits` configured.
- **`NuxtPdfError` and `PDF_ERROR_CODES`** exported from `#pdf`, and
  template-attributed errors: every failure from a template's `render()` carries
  `templateKey`/`templateFile` and a message prefixed with the source file.
- **Development preview workbench** at `/_pdf`: scenario tabs, a per-render
  diagnostics strip (duration, size, page count, and layout passes), and a
  readable error panel. Server-rendered, absent from production builds.
- **Documentation site** under `docs/` and a `playground/pdfs/report.vue`
  demonstrating the TOC, bookmarks, and page numbers end to end.
- **Serverless build proof.** The module is verified to build under the Vercel
  Nitro preset (execution remains verified on node-server).

### Improvements (deliberate divergences from React PDF)

- **Dynamic-text line spacing.** Page-number footers now render at correct
  page-bottom geometry even when a `lineHeight` reaches the dynamic node
  (inherited, percentage, or its own). Upstream React PDF produces invalid
  geometry for that combination and silently drops such footers; Nuxt PDF
  neutralizes the un-carryable `lineHeight` and renders them.
- **Named-destination anchoring.** Internal links and TOC page numbers resolve to
  the **first** page a section starts on, even when the section spans pages.
  React PDF's last-writer-wins destination table points at the last page; Nuxt
  PDF anchors at the first, copy-on-write so a `fixed` node repeated across pages
  keeps its first-page destination.

### Breaking changes

One type-level narrowing: the `bookmark` prop is no longer **typed** on
`PdfLink` and `PdfNote`. It was never tested or claimed there, and outline
entries are verified only on `PdfPage`/`PdfView`/`PdfText`/`PdfImage`, so the
types now match the tested contract. Runtime behavior is unchanged.

Everything else in the 0.1.0 public surface — module options, `#pdf` registry,
components, and `definePdf` — is unchanged; every 0.2.0 addition is opt-in.
`pdfjs-dist` and `@napi-rs/canvas` are added only as **optional** peer
dependencies for the new `/test` entry.

## 0.1.0

Initial external alpha: one Nuxt module, one Vue document tree, one Node server
renderer over exact-pinned React PDF engine packages, and a small set of tested
layout primitives (`PdfDocument`, `PdfPage`, `PdfView`, `PdfText`, `PdfImage`,
`PdfLink`, `PdfNote`) with local image and font embedding and a typed `#pdf`
server registry.
