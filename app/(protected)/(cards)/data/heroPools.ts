/**
 * How many cards each hero can use (docs/PLAN.md, section 4.3). Every hero
 * has between 340 and 380 cards available, split in three layers: neutral
 * cards, cards of its side and cards of its faction.
 */
export const HERO_POOL_SIZE = { min: 340, max: 380 }

/** The layers of a hero's pool: who else can use those cards. */
export const POOL_LAYERS = ['neutral', 'side', 'faction'] as const

export type PoolLayer = (typeof POOL_LAYERS)[number]

/**
 * The size of each layer for every hero: about 150 neutral, 115 of its side
 * (some of them faction cards lent to the whole side, which keep their
 * faction's look) and 80 of its faction (its faction's shared cards, the ones
 * of its faction and side, its signature cards and the cards other factions
 * open to it).
 */
export const POOL_LAYER_SIZE: Record<PoolLayer, { min: number; max: number }> = {
  neutral: { min: 140, max: 165 },
  side: { min: 105, max: 130 },
  faction: { min: 70, max: 100 }
}

/**
 * The cards with no effect at all (no text and no ability) that are allowed:
 * a few plain cards of the Wanderers, the base of the game. Every other card
 * has an effect of its own (section 4.4).
 */
export const MAX_PLAIN_CARDS = 12
