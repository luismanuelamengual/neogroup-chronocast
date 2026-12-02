import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'relic-of-the-ancestors',
  type: 'artifact',
  name: 'Relic of the Ancestors',
  text: 'At the start of each phase: your allies heal 1 and deal 1 light damage to the enemy hero.',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  element: 'light',
  price: 120,
  cost: 2,
  onPhaseStart(ctx) {
    healAllAllies(ctx, ctx.owner, 1)
    damage(ctx, { player: ctx.opponent, slot: 'hero' }, 1, 'light')
  },
  ai: { value: 3, tags: ['removal'] },
  art: {
    subject:
      'Relic of the Ancestors: an ancient relic made of blue steel with silver runes, radiating golden holy light, standing on a hilltop at dusk, swirling around the center, tangerine accents, mystic healer style'
  }
})
