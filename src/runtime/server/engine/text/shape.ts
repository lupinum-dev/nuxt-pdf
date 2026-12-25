// Shaping (after textkit's `generateGlyphs`, `verticalAlignment`,
// `resolveAttachments` and `resolveYOffset`): the glyphs of each run and
// their positions in points, in one pass.
import { NuxtPdfError, PDF_ERROR_CODES } from '../../../shared/errors'
import { glyphWithCodePoints, type FontFeatures } from '../fonts'
import { DEFAULT_FONT_SIZE, type RunStyle, type StyledRun } from './attributed'
import { clusterEnd, composedClusters } from './compose'
import { drawsNothing, isBlank, isMissingGlyph } from './itemize'
import type { Font, Glyph, Position } from './types'
import type { WrappedParagraph } from './words'

/** A run with its glyphs. A glyph of a standard font carries only an id, its code points and its advance. */
export interface ShapedRun extends StyledRun {
  glyphs: ReadonlyArray<Glyph>
  positions: Position[]
  /** For each code unit of the run's string, the index of its glyph. */
  stringIndices: number[]
  /** For each glyph, the index of its first character; a glyph with no code points takes the one before it. */
  glyphIndices: Array<number | undefined>
}

export interface ShapedParagraph extends Omit<WrappedParagraph, 'runs'> {
  runs: ShapedRun[]
}

type FontShaping = { readonly glyphs: ReadonlyArray<Glyph>, readonly positions: ReadonlyArray<Position> }

/**
 * The OpenType features a run turns on beyond the font's defaults:
 * `'tabular-nums'` is `tnum`. A font without the feature ignores it, so its
 * digits stay as they are, as in CSS. A new object each time: fontkit may
 * add `kern` to the object it gets.
 */
export const featuresOf = (fontVariantNumeric: RunStyle['fontVariantNumeric'] | undefined): FontFeatures | undefined =>
  fontVariantNumeric === 'tabular-nums' ? { tnum: true } : undefined

/**
 * The font's shaping. fontkit is told `'ltr'`, so it keeps the order of the
 * string; bidi reordering comes later. Cutting a ligature shapes its parts
 * again (cut.ts). The features are part of the shaping cache's key
 * (`fontForRender`). The standard fonts take none: their digits are tabular.
 */
export const shapeText = (font: Font, text: string, features?: FontFeatures): FontShaping =>
  font.type === 'STANDARD' ? font.layout(text) : font.layout(text, features, undefined, undefined, 'ltr')

/**
 * The UTF-16 length of a glyph's code points: the code units of the string
 * it stands for. A character outside the BMP is two (D40).
 */
export const codeUnitLength = (codePoints: readonly number[] | undefined): number =>
  (codePoints ?? []).reduce((length, codePoint) => length + (codePoint > 0xFFFF ? 2 : 1), 0)

const codeUnits = (glyphs: readonly Glyph[]): number =>
  glyphs.reduce((length, glyph) => length + codeUnitLength(glyph.codePoints), 0)

const stringIndicesOf = (glyphs: FontShaping['glyphs']): number[] => {
  const indices: number[] = []
  glyphs.forEach((glyph, index) => {
    for (let count = codeUnitLength(glyph.codePoints); count > 0; count -= 1) indices.push(index)
  })
  return indices
}

const glyphIndicesOf = (glyphs: FontShaping['glyphs']): Array<number | undefined> => {
  const indices: Array<number | undefined> = []
  let character = 0
  glyphs.forEach((glyph, index) => {
    const length = codeUnitLength(glyph.codePoints)
    indices.push(length === 0 ? indices[index - 1] : character)
    character += length
  })
  return indices
}

const codePointsOf = (text: string): number[] => [...text].map(character => character.codePointAt(0)!)

/** The characters of a glyph, decomposed. */
const decomposedText = (glyph: Glyph): string => String.fromCodePoint(...glyph.codePoints).normalize('NFD')

/** The code points of glyphs that together draw `text`, `text.length` code units in all (`coverText`). */
const coverGroup = (text: string, glyphs: readonly Glyph[]): readonly Glyph[] => {
  if (codeUnits(glyphs) === text.length) return glyphs
  const decomposed = glyphs.map(glyph => glyphWithCodePoints(glyph, codePointsOf(decomposedText(glyph))))
  if (codeUnits(decomposed) === text.length) return decomposed
  return glyphs.map((glyph, index) => glyphWithCodePoints(glyph, index === 0 ? codePointsOf(text) : []))
}

/** Whether the code points of the glyphs, in order, are those of `text`. */
const drawsAsWritten = (text: string, glyphs: readonly Glyph[]): boolean => {
  let at = 0
  for (const glyph of glyphs) {
    for (const codePoint of glyph.codePoints) {
      if (text.codePointAt(at) !== codePoint) return false
      at += codePoint > 0xFFFF ? 2 : 1
    }
  }
  return at === text.length
}

/**
 * The glyphs of a shaped text with code points that cover its code units one
 * to one, so the offsets of the run, its line breaks and its text layer stay
 * those of the text. Shaping may draw a canonically equivalent text: fontkit
 * composes "e" + U+0301 to the glyph of "é", and compose.ts does so for a
 * font without the mark. Both texts have the same length in NFD, which pairs
 * each group of glyphs with its clusters. Glyphs that draw another text (a
 * dotted circle that a shaper adds) keep the code points they have.
 */
const coverText = (text: string, glyphs: readonly Glyph[]): readonly Glyph[] => {
  // Not the total length: "A\u030A" drawn as one "Å" and "ǹ" drawn as two
  // parts add up to the same, and each cluster still needs its own glyphs.
  if (drawsAsWritten(text, glyphs)) return glyphs
  const covered: Glyph[] = []
  let group: Glyph[] = []
  let start = 0
  let end = 0
  /** NFD code units that the glyphs of the group have and its clusters lack. */
  let ahead = 0
  for (const glyph of glyphs) {
    group.push(glyph)
    ahead += decomposedText(glyph).length
    while (ahead > 0 && end < text.length) {
      const next = clusterEnd(text, end)
      ahead -= text.slice(end, next).normalize('NFD').length
      end = next
    }
    if (ahead !== 0) continue
    covered.push(...coverGroup(text.slice(start, end), group))
    group = []
    start = end
  }
  return group.length === 0 && start === text.length ? covered : glyphs
}

/**
 * The font's shaping of a text, with each cluster the font draws composed
 * (compose.ts) shaped as its precomposed form.
 */
const shapeComposed = (font: Font, text: string, features: FontFeatures | undefined): FontShaping => {
  let composedText = ''
  let at = 0
  for (const { start, end, composed } of composedClusters(font, text)) {
    composedText += text.slice(at, start) + composed
    at = end
  }
  const { glyphs, positions } = shapeText(font, composedText + text.slice(at), features)
  return { glyphs: coverText(text, glyphs), positions }
}

/** U+FFFC, the character an inline image or a leader stands for. */
const ATTACHMENT_CODE = 0xFFFC

/**
 * A glyph for blank characters (a tab, a bidi control, a space) that its font
 * lacks: the font's `.notdef`. It is never painted (`paintedGlyphs`).
 */
const isSilent = (font: Font, glyph: Glyph): boolean =>
  glyph.codePoints.length > 0 && glyph.codePoints.every(codePoint => isBlank(codePoint) && !font.hasGlyphForCodePoint(codePoint))

/**
 * A glyph id that a standard font lacks. It does not fit the font's one-byte
 * codes: the low byte alone painted another letter ("Ł", U+0141, as "A"). It
 * is never painted.
 */
const isMissingInStandardFont = (font: Font, glyph: Glyph): boolean =>
  font.type === 'STANDARD' && !font.hasGlyphForCodePoint(glyph.id)

/**
 * The glyphs of a run with a "?" for each character that a standard font
 * lacks: the font has no `.notdef` to show, and a letter that is silently
 * absent changes a name unseen. A standard font has one glyph per UTF-16 code
 * unit, so the second half of an astral character stays unpainted.
 */
const withQuestionMarks = (font: Font, { glyphs, positions }: FontShaping): FontShaping => {
  const isLowSurrogate = (id: number | undefined): boolean => id !== undefined && id >= 0xDC00 && id <= 0xDFFF
  const shown = glyphs.map((glyph, index) => {
    if (!isMissingInStandardFont(font, glyph) || isLowSurrogate(glyph.id)) return false
    const next = glyphs[index + 1]?.id
    // The whole character decides: an astral variation selector draws nothing.
    return isMissingGlyph(font, isLowSurrogate(next) ? String.fromCharCode(glyph.id, next!).codePointAt(0)! : glyph.id)
  })
  if (!shown.includes(true)) return { glyphs, positions }
  const mark = shapeText(font, '?')
  return {
    glyphs: glyphs.map((glyph, index) => shown[index] ? { ...mark.glyphs[0]!, codePoints: glyph.codePoints } : glyph),
    positions: positions.map((position, index) => shown[index] ? mark.positions[0]! : position),
  }
}

/**
 * The advance of a space that its font lacks, in em: the standard space
 * width (Helvetica's 278 of 1000), which such a space took before the text
 * used only the fonts it names. Other blank characters take no room.
 */
const MISSING_SPACE_EM = 0.278

/**
 * The glyphs of a run that paint, with their positions. A silent glyph, or
 * one that a standard font lacks, is left out and its advance goes to the painted glyph before it, or for a
 * leading one, to the offset and advance of the first painted glyph.
 */
export const paintedGlyphs = (font: Font, glyphs: readonly Glyph[], positions: readonly Position[]): { glyphs: Glyph[], positions: Position[] } => {
  const painted = { glyphs: [] as Glyph[], positions: [] as Position[] }
  let pending = 0
  glyphs.forEach((glyph, index) => {
    const position = positions[index]!
    if (isSilent(font, glyph) || isMissingInStandardFont(font, glyph)) {
      const previous = painted.positions.at(-1)
      if (previous === undefined) pending += position.xAdvance
      else previous.xAdvance += position.xAdvance
      return
    }
    painted.glyphs.push(glyph)
    painted.positions.push(pending === 0 ? { ...position } : { ...position, xOffset: position.xOffset + pending, xAdvance: position.xAdvance + pending })
    pending = 0
  })
  return painted
}

/**
 * A run's glyphs and positions. A position is scaled to points and gets the
 * letter spacing, the last one too; the glyph of an inline image advances by
 * the image's width. The offsets are the font's: a mark or the dot of an
 * Arabic letter sits where the font puts it, also above or below the
 * baseline. Offsets move a glyph only where it is drawn, never a line box.
 *
 * The positions are new objects: the font returns the same frozen shaped
 * object for the same string within a render.
 */
export const shapeRun = (string: string, run: StyledRun): ShapedRun => {
  const stack = run.attributes.font
  if (!stack) return { ...run, glyphs: [], stringIndices: [], glyphIndices: [], positions: [] }
  const font = stack[0]
  // Itemization gives every run of a non-empty paragraph its font, and the
  // empty run its stack.
  if (font === undefined) throw new NuxtPdfError(PDF_ERROR_CODES.RenderError, 'A text run has no font.')
  const shaped = withQuestionMarks(font, shapeComposed(font, string.slice(run.start, run.end), featuresOf(run.attributes.fontVariantNumeric)))
  const scale = run.attributes.scale || (font.unitsPerEm ? (run.attributes.fontSize || DEFAULT_FONT_SIZE) / font.unitsPerEm : 0)
  const spacing = run.attributes.characterSpacing || 0
  // An inline image is as wide as the image, a leader as its margins
  // before it grows (justify.ts).
  const { attachment, leader } = run.attributes
  const objectWidth = attachment?.width || (leader ? leader.before + leader.after : undefined)
  const positions = shaped.positions.map((position, index): Position => {
    const glyph = shaped.glyphs[index]!
    if (isSilent(font, glyph)) {
      const space = glyph.codePoints.some(codePoint => !drawsNothing(codePoint))
      return { xAdvance: space ? MISSING_SPACE_EM * (run.attributes.fontSize || DEFAULT_FONT_SIZE) + spacing : 0, yAdvance: 0, xOffset: 0, yOffset: 0 }
    }
    return {
      ...position,
      xAdvance: objectWidth !== undefined && glyph.codePoints.includes(ATTACHMENT_CODE)
        ? objectWidth
        : position.xAdvance * scale + spacing,
      yAdvance: position.yAdvance * scale,
      xOffset: position.xOffset * scale,
      yOffset: position.yOffset * scale,
    }
  })
  return { ...run, positions, stringIndices: stringIndicesOf(shaped.glyphs), glyphIndices: glyphIndicesOf(shaped.glyphs), glyphs: shaped.glyphs }
}

/** The paragraph with every run shaped. */
export const shape = (paragraph: WrappedParagraph): ShapedParagraph =>
  ({ ...paragraph, runs: paragraph.runs.map(run => shapeRun(paragraph.string, run)) })
