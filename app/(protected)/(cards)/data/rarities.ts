import { Rarity } from '@/app/(protected)/(engine)/models/Rarity'

/** Price range of a single card in the shop, by rarity (docs/PLAN.md, section 11.2). */
export const PRICE_RANGES: Record<Rarity, { min: number; max: number }> = {
  common: { min: 40, max: 70 },
  uncommon: { min: 120, max: 220 },
  rare: { min: 250, max: 500 },
  epic: { min: 700, max: 1000 },
  legendary: { min: 1200, max: 1600 },
  exotic: { min: 1800, max: 2200 },
  mythic: { min: 2500, max: 3000 }
}
