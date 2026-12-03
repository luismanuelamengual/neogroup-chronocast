import { Rarity } from '@/app/(protected)/(engine)/models/Rarity'

/**
 * Price of a playable hero in the shop, by its rarity: a hero opens a whole
 * new way to play, so it costs a bit more than the dearest card of its
 * rarity (PRICE_RANGES). Today there are only common, uncommon, epic and
 * legendary heroes; the other rarities keep a price for when there are.
 * Boss heroes are never sold. Like the cards, its rarity opens with the
 * player's level (RARITY_LEVELS).
 */
export const HERO_PRICES: Record<Rarity, number> = {
  common: 200,
  uncommon: 300,
  rare: 600,
  epic: 1200,
  legendary: 1800,
  exotic: 2400,
  mythic: 3200
}

/** A card sells for this share of its price, rounded (docs/PLAN.md, section 11.3). */
export const SELL_RATE = 0.5

/** Most copies of a card bought at once. */
export const MAX_BUY_COUNT = 10

/** From this rarity up, selling a card asks for confirmation. */
export const CONFIRM_SELL_FROM: Rarity = 'epic'
