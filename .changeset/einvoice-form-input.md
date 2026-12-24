---
'@lupinum/nuxt-pdf': patch
---

Fix `validateEInvoice` for form input, missing numbers and XRechnung cash discounts.

It reports a field with the wrong type, such as `lines: [null]`, as `PDF-VALUE` and does not throw. It reports a missing required number, such as `quantity`, with its EN 16931 rule, such as `BR-22`. For `XRECHNUNG`, it reports cash discount (Skonto) lines in `payment.terms` with a wrong format as `BR-DE-18`.

The messages for a missing optional peer dependency name the supported version in the install command.
