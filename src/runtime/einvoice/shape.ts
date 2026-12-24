import type {
  EInvoice,
  EInvoiceAddress,
  EInvoiceContact,
  EInvoiceDelivery,
  EInvoiceDocumentAllowanceCharge,
  EInvoiceElectronicAddress,
  EInvoiceIssue,
  EInvoiceLine,
  EInvoiceLineAllowanceCharge,
  EInvoicePayment,
  EInvoicePaymentMeans,
  EInvoicePeriod,
  EInvoicePrecedingInvoice,
  EInvoiceSeller,
  EInvoiceVat,
} from './types'

/**
 * What a field must be before the rules may read it. `nullable` marks a field
 * whose `null` the rules and the XML writer already read as missing.
 */
type Shape
  = | { kind: 'text', nullable?: true }
    | { kind: 'list', of: Shape, nullable?: true }
    | { kind: 'object', fields: Readonly<Record<string, Shape>>, nullable?: true }
    // The rule of the field accepts any type and reports a wrong one itself.
    | { kind: 'checked-by-rule' }

/** Every field of every member of a union, so a new field needs a shape here. */
type FieldShapes<T> = Record<T extends unknown ? keyof T : never, Shape>

const text: Shape = { kind: 'text' }
const nullableText: Shape = { kind: 'text', nullable: true }
const checkedByRule: Shape = { kind: 'checked-by-rule' }
const list = (of: Shape): Shape => ({ kind: 'list', of, nullable: true })
const object = <T>(fields: FieldShapes<T>): Shape => ({ kind: 'object', fields })
const nullableObject = <T>(fields: FieldShapes<T>): Shape => ({ kind: 'object', fields, nullable: true })

const address = object<EInvoiceAddress>({
  line1: text,
  line2: text,
  line3: text,
  city: text,
  postcode: text,
  region: text,
  country: nullableText,
})

const period = object<EInvoicePeriod>({ start: nullableText, end: nullableText })

const vat = nullableObject<EInvoiceVat>({ category: nullableText, rate: checkedByRule, exemptionReason: nullableText })

// The seller has every field of the buyer.
const party = nullableObject<EInvoiceSeller>({
  name: nullableText,
  tradingName: text,
  address,
  vatId: text,
  legalRegistrationId: text,
  contact: object<EInvoiceContact>({ name: text, phone: text, email: text }),
  electronicAddress: object<EInvoiceElectronicAddress>({ email: nullableText, value: nullableText, scheme: nullableText }),
  taxNumber: text,
  legalInformation: text,
})

const documentAllowanceCharges = list(object<EInvoiceDocumentAllowanceCharge>({ amount: checkedByRule, reason: nullableText, vat }))
const lineAllowanceCharges = list(object<EInvoiceLineAllowanceCharge>({ amount: checkedByRule, reason: nullableText }))

const INVOICE = object<EInvoice>({
  number: nullableText,
  issueDate: nullableText,
  type: nullableText,
  businessProcess: nullableText,
  currency: nullableText,
  notes: list(text),
  buyerReference: text,
  orderReference: text,
  contractReference: text,
  precedingInvoices: list(object<EInvoicePrecedingInvoice>({ number: nullableText, issueDate: nullableText })),
  seller: party,
  buyer: party,
  delivery: nullableObject<EInvoiceDelivery>({ date: nullableText, name: text, address }),
  billingPeriod: period,
  payment: nullableObject<EInvoicePayment>({
    dueDate: nullableText,
    terms: text,
    reference: text,
    means: object<EInvoicePaymentMeans>({
      type: nullableText,
      iban: nullableText,
      accountId: nullableText,
      accountName: text,
      bic: text,
      mandateReference: text,
      creditorId: text,
      debtorIban: text,
      lastDigits: text,
      holder: text,
      code: nullableText,
      information: text,
    }),
  }),
  allowances: documentAllowanceCharges,
  charges: documentAllowanceCharges,
  lines: list(object<EInvoiceLine>({
    id: nullableText,
    name: nullableText,
    description: text,
    quantity: checkedByRule,
    unit: checkedByRule,
    netPrice: checkedByRule,
    priceBaseQuantity: checkedByRule,
    allowances: lineAllowanceCharges,
    charges: lineAllowanceCharges,
    vat,
    period,
    sellerItemId: text,
    buyerItemId: text,
    standardItemId: object<NonNullable<EInvoiceLine['standardItemId']>>({ id: nullableText, scheme: nullableText }),
    orderLineReference: text,
  })),
  prepaidAmount: checkedByRule,
  roundingAmount: checkedByRule,
})

const EXPECTED = { text: 'a string', list: 'a list', object: 'an object' } as const

const kindOf = (value: unknown): string =>
  value === null ? 'null' : Array.isArray(value) ? 'list' : typeof value === 'string' ? 'text' : typeof value

const check = (value: unknown, shape: Shape, path: string, issues: EInvoiceIssue[]): void => {
  if (shape.kind === 'checked-by-rule' || (value === null && shape.nullable)) return
  const kind = kindOf(value)
  if (kind !== shape.kind) {
    issues.push({ rule: 'PDF-VALUE', path, message: `${path} must be ${EXPECTED[shape.kind]}, got ${kind === 'text' ? 'string' : kind}. Correct the value or leave it out.` })
    return
  }
  if (shape.kind === 'list') {
    // `entries` also visits the holes of a sparse list.
    for (const [index, entry] of (value as unknown[]).entries()) check(entry, shape.of, `${path}[${index}]`, issues)
  }
  else if (shape.kind === 'object') {
    for (const [key, field] of Object.entries(shape.fields)) {
      const entry = (value as Record<string, unknown>)[key]
      // A missing field is not malformed: the rules report the required ones.
      if (entry !== undefined) check(entry, field, `${path}.${key}`, issues)
    }
  }
}

/**
 * The fields of an untyped invoice, such as a request body, whose type the
 * rules and the XML writer cannot read. Empty when every field is safe to read.
 */
export const invoiceShapeIssues = (invoice: unknown): EInvoiceIssue[] => {
  const issues: EInvoiceIssue[] = []
  check(invoice, INVOICE, 'invoice', issues)
  return issues
}
