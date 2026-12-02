import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageRandomAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'moonlit-basilisk',
  type: 'ally',
  name: 'Moonlit Basilisk',
  text: 'When it dies: deal 4 fire damage to a random enemy ally.',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['eclipse'] },
  rarity: 'uncommon',
  element: 'fire',
  resist: ['fire'],
  weak: ['ice'],
  price: 160,
  cost: 3,
  tribe: 'drake',
  keywords: ['shield'],
  attack: 2,
  health: 7,
  onDeath(ctx) {
    damageRandomAlly(ctx, ctx.opponent, 4)
  },
  ai: { value: 3, tags: ['removal'] },
  art: {
    subject:
      'Moonlit Basilisk: a basilisk with golden scales and a rooster crest, rearing up, cobalt blue accents, medieval magic order style'
  }
})
