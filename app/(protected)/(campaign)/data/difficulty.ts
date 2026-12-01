/** Battles in a campaign; the last one is the boss. */
export const STAGES_PER_CAMPAIGN = 10

/**
 * The difficulty curve of every campaign (docs/PLAN.md, section 13.2), by
 * battle: the computer's level and the rewards of the first win (the
 * computer's deck is the rival's campaign deck, data/cpuDecks.ts).
 */
export const STAGE_RULES: { aiLevel: number; gold: number; pack: string | null }[] = [
  { aiLevel: 1, gold: 75, pack: null },
  { aiLevel: 1, gold: 90, pack: null },
  { aiLevel: 2, gold: 120, pack: null },
  { aiLevel: 2, gold: 150, pack: null },
  { aiLevel: 3, gold: 180, pack: 'chronicler' },
  { aiLevel: 3, gold: 225, pack: null },
  { aiLevel: 4, gold: 270, pack: null },
  { aiLevel: 4, gold: 330, pack: null },
  { aiLevel: 5, gold: 390, pack: null },
  { aiLevel: 6, gold: 450, pack: 'guardian' }
]
