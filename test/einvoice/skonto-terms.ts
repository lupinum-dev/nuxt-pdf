/**
 * Payment terms and whether XRechnung accepts them (BR-DE-18).
 * `validators.test.ts` checks the same verdicts with the KoSIT validator.
 */
export const SKONTO_TERMS: readonly (readonly [terms: string, valid: boolean])[] = [
  ['#SKONTO#TAGE=14#PROZENT=2.00#\n', true],
  ['#SKONTO#TAGE=14#PROZENT=2.00#\r\n', true],
  ['#SKONTO#TAGE=7#PROZENT=3.00#\n#SKONTO#TAGE=14#PROZENT=2.25#BASISBETRAG=-357.93#\n', true],
  ['Example terms.\n  #SKONTO#TAGE=14#PROZENT=2.00#  \nNet within 30 days.', true],
  ['Net within 30 days, see order #12.', true],
  ['See order #12#', true],
  // The format.
  ['#SKONTO#TAGE=14#PROZENT=2#\n', false],
  ['#SKONTO#TAGE=14#PROZENT=2,00#\n', false],
  ['#SKONTO#TAGE=14#PROZENT=-2.00#\n', false],
  ['#SKONTO#PROZENT=2.00#TAGE=14#\n', false],
  ['#SKONTO#TAGE=14 #PROZENT=2.00#\n', false],
  ['#skonto#tage=14#prozent=2.00#\n', false],
  ['#SKONTO#TAGE=14#PROZENT=2.00#BASISBETRAG=100#\n', false],
  ['#SKONTO#TAGE=14#PROZENT=2.00\n', false],
  ['#SKONTO#TAGE=14#PROZENT=2.00#\n# Example note\n', false],
  // The line break after the last #.
  ['#SKONTO#TAGE=14#PROZENT=2.00#', false],
  ['#SKONTO#TAGE=14#PROZENT=2.00#\nSee order #12# too.', false],
]
