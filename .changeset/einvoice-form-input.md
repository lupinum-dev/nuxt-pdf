---
'@lupinum/nuxt-pdf': patch
---

Fix `validateEInvoice` for form input and XRechnung cash discounts.

It reports a field with the wrong type, such as `lines: [null]`, as `PDF-VALUE` and does not throw. For `XRECHNUNG`, it reports cash discount (Skonto) lines in `payment.terms` with a wrong format as `BR-DE-18`.
