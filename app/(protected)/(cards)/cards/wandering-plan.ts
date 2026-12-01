import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'wandering-plan',
  type: 'ability',
  subtype: 'program',
  name: 'Wandering Plan',
  text: 'Deal 2 damage to every enemy ally.',
  flavor: 'The plan changes every era.',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  price: 160,
  cost: 3,
  onPlay(ctx) {
    damageAllAllies(ctx, ctx.opponent, 2)
  },
  ai: { value: 3, tags: ['removal'] },
  art: {
    subject:
      'Wandering Plan: a battle map table with glowing pieces and arrows, in a snowy pass, diagonal dynamic composition, cobalt blue accents, time rift wanderer style'
  }
})
