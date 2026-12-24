import { describe, expect, it } from 'vitest'
import { renderEInvoiceXml, validateEInvoice } from '../../src/runtime/einvoice'
import type { EInvoice, EInvoiceProfile } from '../../src/runtime/einvoice'
import { NuxtPdfError, PDF_ERROR_CODES } from '../../src/runtime/shared/errors'
import { generatedInvoices } from './generate'
import { forXRechnung, VALID_INVOICES } from './invoices'
import { RULE_CASES } from './rule-cases'
import { SKONTO_TERMS } from './skonto-terms'

const PROFILES: readonly EInvoiceProfile[] = ['MINIMUM', 'BASIC WL', 'BASIC', 'EN 16931', 'XRECHNUNG']

/** An invoice with every nested object and list, so a path can point into each. */
const FULL_INVOICE: EInvoice = (() => {
  const invoice = forXRechnung(VALID_INVOICES['one-line']!)
  const vat = { category: 'standard', rate: 19 } as const
  const reduction = { amount: 1, reason: 'Example' }
  return {
    ...invoice,
    notes: ['Example note'],
    precedingInvoices: [{ number: 'INV-0000' }],
    delivery: { date: '2026-11-01', address: invoice.buyer.address },
    billingPeriod: { start: '2026-11-01', end: '2026-11-30' },
    allowances: [{ ...reduction, vat }],
    charges: [{ ...reduction, vat }],
    prepaidAmount: 1,
    roundingAmount: 0,
    lines: [{ ...invoice.lines[0]!, priceBaseQuantity: 1, allowances: [reduction], charges: [reduction], period: { start: '2026-11-01' }, standardItemId: { id: '4000001000005', scheme: '0160' } }],
  }
})()

/** The issue path of every field in an invoice, nested ones included. */
const fieldPaths = (value: object, path = 'invoice'): string[] => Object.entries(value).flatMap(([key, entry]) => {
  const at = Array.isArray(value) ? `${path}[${key}]` : `${path}.${key}`
  return [at, ...(typeof entry === 'object' && entry !== null ? fieldPaths(entry, at) : [])]
})

/** A copy of an invoice with one value replaced, by its issue path. */
const withValue = (path: string, value: unknown, invoice = FULL_INVOICE): EInvoice => {
  // Through JSON like a request body: `structuredClone` keeps shared objects shared.
  const root = { invoice: JSON.parse(JSON.stringify(invoice)) as EInvoice }
  const keys = path.split(/[.[\]]+/).filter(Boolean)
  const parent = keys.slice(0, -1).reduce<object>((target, key) => Reflect.get(target, key), root)
  Reflect.set(parent, keys.at(-1)!, value)
  return root.invoice
}

const MALFORMED: readonly (readonly [string, unknown])[] = [
  ['invoice', []],
  // Objects. `null` where the rules do not read it as missing.
  ...['seller', 'buyer', 'delivery', 'payment', 'allowances[0].vat', 'charges[0].vat', 'lines[0].vat'].flatMap(path =>
    [[`invoice.${path}`, 'text'], [`invoice.${path}`, []]] as const),
  ...[
    'precedingInvoices[0]', 'seller.address', 'seller.contact', 'seller.electronicAddress', 'buyer.address',
    'buyer.electronicAddress', 'delivery.address', 'billingPeriod', 'payment.means', 'allowances[0]', 'charges[0]',
    'lines[0]', 'lines[0].allowances[0]', 'lines[0].charges[0]', 'lines[0].period', 'lines[0].standardItemId',
  ].flatMap(path => [[`invoice.${path}`, null], [`invoice.${path}`, 'text']] as const),
  // Lists.
  ...['notes', 'precedingInvoices', 'allowances', 'charges', 'lines', 'lines[0].allowances', 'lines[0].charges']
    .flatMap(path => [[`invoice.${path}`, {}], [`invoice.${path}`, 'text']] as const),
  // Texts: a number, `null`, and an object that cannot become a string.
  ['invoice.notes[0]', null],
  ['invoice.number', 123],
  ['invoice.type', { toString: 1, valueOf: 1 }],
  ['invoice.buyerReference', 123],
  ['invoice.seller.vatId', 123],
  ['invoice.buyer.vatId', null],
  ['invoice.seller.address.city', null],
  ['invoice.seller.contact.phone', 123],
  ['invoice.billingPeriod.start', { toString: 1, valueOf: 1 }],
  ['invoice.payment.terms', 14],
  ['invoice.payment.means.type', { toString: 1, valueOf: 1 }],
  ['invoice.lines[0].vat.category', { toString: 1, valueOf: 1 }],
  ['invoice.lines[0].description', 123],
]

describe('validateEInvoice', () => {
  // Catches a rule that is never reported, or reported at another field: the
  // smallest change that breaks the rule must give that rule at that path.
  it.each(RULE_CASES.map(entry => [entry.rule, entry.path, entry] as const))('reports %s at %s', (_rule, _path, entry) => {
    const issues = validateEInvoice(entry.invoice, { profile: entry.profile })
    expect(issues).toContainEqual(expect.objectContaining({ rule: entry.rule, path: entry.path }))
    for (const issue of issues) expect(issue.message.length).toBeGreaterThan(20)
  })

  // Catches false positives: a check that rejects a valid invoice. Only the
  // rounding amount, which BASIC and BASIC WL cannot carry, is reported.
  it('reports nothing for the valid invoices in the Factur-X profiles', () => {
    const reported = PROFILES.filter(profile => profile !== 'XRECHNUNG').flatMap(profile =>
      Object.entries(VALID_INVOICES).flatMap(([name, invoice]) =>
        validateEInvoice(invoice, { profile }).map(issue => `${profile} ${name} ${issue.rule}`)))
    expect(reported.sort()).toEqual(['BASIC WL prepaid-and-rounding BR-CO-16', 'BASIC prepaid-and-rounding BR-CO-16'].sort())
  })

  // Catches XRechnung checks that demand more than XRechnung: every fixture
  // with the XRechnung fields, and every generated invoice, is clean.
  it('reports nothing for the valid invoices with the XRechnung fields', () => {
    const invoices = [...Object.values(VALID_INVOICES).map(forXRechnung), ...generatedInvoices()]
    expect(invoices.flatMap(invoice => validateEInvoice(invoice, { profile: 'XRECHNUNG' }))).toEqual([])
    expect(generatedInvoices().flatMap(invoice => validateEInvoice(invoice, { profile: 'EN 16931' }))).toEqual([])
  })

  // Catches the BR-DE rules leaking into EN 16931: an invoice without the
  // XRechnung fields is valid EN 16931.
  it('applies the XRechnung rules only to XRECHNUNG', () => {
    const invoice = VALID_INVOICES['outside-scope']!
    expect(validateEInvoice(invoice, { profile: 'EN 16931' })).toEqual([])
    expect(validateEInvoice(invoice, { profile: 'XRECHNUNG' }).map(issue => issue.rule))
      .toEqual(['BR-DE-15', 'BR-DE-2', 'PEPPOL-EN16931-R020', 'PEPPOL-EN16931-R010'])
  })

  // Catches a malformed value escaping as an exception: the form must get a
  // list, not a crash.
  it('returns malformed values as issues instead of throwing', () => {
    const invoice = { ...VALID_INVOICES['one-line']!, issueDate: '2.11.2026', lines: [{ ...VALID_INVOICES['one-line']!.lines[0]!, netPrice: 'abc', quantity: Number.NaN }] }
    expect(validateEInvoice(invoice, { profile: 'EN 16931' }).map(issue => `${issue.rule} ${issue.path}`)).toEqual([
      'PDF-VALUE invoice.issueDate',
      'PDF-VALUE invoice.lines[0].quantity',
      'PDF-VALUE invoice.lines[0].netPrice',
    ])
  })

  // A request body as `readBody` gives it: null for "null", undefined for an
  // empty body. Catches a TypeError on the missing invoice.
  it.each(['null', undefined])('returns one issue for a missing invoice (%s)', (body) => {
    const invoice = body === undefined ? undefined : JSON.parse(body)
    expect(validateEInvoice(invoice, { profile: 'XRECHNUNG' })).toEqual([
      { rule: 'PDF-VALUE', path: 'invoice', message: 'invoice is missing. Send the invoice data as an object.' },
    ])
  })

  // A request body with a wrong type at each object, list and text the
  // validator or the writer reads. Catches a TypeError, and an empty list for
  // data `renderEInvoiceXml` then crashes on.
  it.each(MALFORMED)('reports the malformed value %s = %j as PDF-VALUE', (path, value) => {
    const invoice = withValue(path, value)
    for (const profile of PROFILES) {
      expect(validateEInvoice(invoice, { profile }).map(issue => `${issue.rule} ${issue.path}`)).toEqual([`PDF-VALUE ${path}`])
    }
  })

  // Wrong behaviour caught: `null` for a missing value is reported as a type error, so a caller loses the rule ID.
  it('reports null as the missing value it stands for', () => {
    const base = VALID_INVOICES['one-line']!
    const rules = (invoice: object) => validateEInvoice(invoice as EInvoice, { profile: 'EN 16931' }).map(issue => `${issue.rule} ${issue.path}`)
    expect(rules({ ...base, seller: { ...base.seller, name: null } })).toEqual(['BR-06 invoice.seller.name'])
    expect(rules({ ...base, lines: null })).toContain('BR-16 invoice.lines')
  })

  it('reports every malformed value of an invoice at once', () => {
    const invoice = { ...VALID_INVOICES['one-line'], seller: { vatId: 123 }, allowances: {}, lines: [null, 'text'] }
    expect(validateEInvoice(invoice as unknown as EInvoice, { profile: 'XRECHNUNG' }).map(issue => issue.path))
      .toEqual(['invoice.seller.vatId', 'invoice.allowances', 'invoice.lines[0]', 'invoice.lines[1]'])
  })

  // Catches a missing number that gives an empty list, though the writer
  // rejects the invoice. The rules are those of the CEN Schematron.
  it.each([
    ['BR-22', 'invoice.lines[0].quantity'],
    ['BR-26', 'invoice.lines[0].netPrice'],
    ['BR-S-05', 'invoice.lines[0].vat.rate'],
    ['BR-41', 'invoice.lines[0].allowances[0].amount'],
    ['BR-43', 'invoice.lines[0].charges[0].amount'],
    ['BR-31', 'invoice.allowances[0].amount'],
    ['BR-S-06', 'invoice.allowances[0].vat.rate'],
    ['BR-36', 'invoice.charges[0].amount'],
    ['BR-S-07', 'invoice.charges[0].vat.rate'],
  ])('reports %s for the missing number %s', (rule, path) => {
    const invoice = withValue(path, undefined)
    for (const profile of PROFILES) {
      expect(validateEInvoice(invoice, { profile }).map(issue => `${issue.rule} ${issue.path}`)).toEqual([`${rule} ${path}`])
    }
  })

  // An empty list means the writer accepts the invoice. Removes every field of
  // every fixture in turn, so an optional field stays optional and a field the
  // writer needs is reported.
  it('returns an empty list only for an invoice renderEInvoiceXml accepts', () => {
    const invoices = [FULL_INVOICE, ...Object.values(VALID_INVOICES).map(forXRechnung)]
    const failures = invoices.flatMap(invoice => fieldPaths(invoice).flatMap(path => PROFILES.flatMap((profile) => {
      const changed = withValue(path, undefined, invoice)
      if (validateEInvoice(changed, { profile }).length > 0) return []
      try {
        renderEInvoiceXml(changed, { profile })
        return []
      }
      catch (error) {
        return [`${invoice.number} without ${path} as ${profile}: ${String(error)}`]
      }
    })))
    expect(failures).toEqual([])
    for (const field of ['priceBaseQuantity', 'period', 'standardItemId']) {
      expect(validateEInvoice(withValue(`invoice.lines[0].${field}`, undefined), { profile: 'XRECHNUNG' })).toEqual([])
    }
    for (const field of ['prepaidAmount', 'roundingAmount']) {
      expect(validateEInvoice(withValue(`invoice.${field}`, undefined), { profile: 'XRECHNUNG' })).toEqual([])
    }
  })

  // Catches a stack overflow on a body that nests an unknown field.
  it('does not throw for a deeply nested unknown field', () => {
    const extra: unknown = JSON.parse(`${'['.repeat(50_000)}${']'.repeat(50_000)}`)
    expect(validateEInvoice({ ...VALID_INVOICES['one-line']!, extra } as EInvoice, { profile: 'EN 16931' })).toEqual([])
  })

  // BR-DE-18 with the verdicts of the KoSIT validator. Catches a wrong
  // format that passes, and free text or a valid discount that is rejected.
  it.each(SKONTO_TERMS)('checks the cash discount terms %j (valid: %s) only in XRECHNUNG', (terms, valid) => {
    const base = forXRechnung(VALID_INVOICES['one-line']!)
    const invoice = { ...base, payment: { ...base.payment, terms } }
    expect(validateEInvoice(invoice, { profile: 'XRECHNUNG' }).map(issue => `${issue.rule} ${issue.path}`))
      .toEqual(valid ? [] : ['BR-DE-18 invoice.payment.terms'])
    expect(validateEInvoice(invoice, { profile: 'EN 16931' })).toEqual([])
  })
})

describe('renderEInvoiceXml', () => {
  // Catches writing XML for an invoice that breaks a rule, and losing the
  // issues on the way: the error carries the same list validateEInvoice gives.
  it('refuses an invoice with issues with PDF_INVOICE_INVALID and the issues', () => {
    const entry = RULE_CASES.find(candidate => candidate.rule === 'BR-DE-15')!
    const error = (() => {
      try {
        renderEInvoiceXml(entry.invoice, { profile: 'XRECHNUNG' })
      }
      catch (caught) {
        return caught
      }
      return undefined
    })()
    expect(error).toBeInstanceOf(NuxtPdfError)
    expect(error).toMatchObject({
      code: PDF_ERROR_CODES.InvoiceInvalid,
      issues: validateEInvoice(entry.invoice, { profile: 'XRECHNUNG' }),
      message: expect.stringContaining('BR-DE-15 at invoice.buyerReference'),
    })
  })
})
