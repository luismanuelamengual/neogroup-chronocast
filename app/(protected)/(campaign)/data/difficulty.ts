/** Battles in a campaign; the last one is the boss. */
export const STAGES_PER_CAMPAIGN = 10

/**
 * The difficulty curve of every campaign (docs/PLAN.md, section 13.2), by
 * battle: the computer's level, how many cards of the rival's campaign deck
 * (data/cpuDecks.ts) it keeps (39: all of them; fewer: a trimmed deck that
 * fills up with the rival's basic deck), and the rewards of the first win.
 */
export const STAGE_RULES: { aiLevel: number; deckPower: number; gold: number; pack: string | null }[] = [
  { aiLevel: 1, deckPower: 18, gold: 75, pack: null },
  { aiLevel: 1, deckPower: 19, gold: 90, pack: null },
  { aiLevel: 2, deckPower: 24, gold: 120, pack: null },
  { aiLevel: 2, deckPower: 25, gold: 150, pack: null },
  { aiLevel: 3, deckPower: 39, gold: 180, pack: 'chronicler' },
  { aiLevel: 3, deckPower: 39, gold: 225, pack: null },
  { aiLevel: 4, deckPower: 39, gold: 270, pack: null },
  { aiLevel: 4, deckPower: 39, gold: 330, pack: null },
  { aiLevel: 5, deckPower: 39, gold: 390, pack: null },
  { aiLevel: 6, deckPower: 39, gold: 450, pack: 'guardian' }
]
