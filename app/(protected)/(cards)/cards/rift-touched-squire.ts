import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { discardRandom } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'rift-touched-squire',
  type: 'ally',
  name: 'Rift-Touched Squire',
  text: 'When it dies: the enemy discards a random card.',
  flavor: 'She serves a knight from another century.',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  element: 'time',
  price: 180,
  cost: 3,
  keywords: ['ranged'],
  attack: 3,
  health: 5,
  onDeath(ctx) {
    discardRandom(ctx, ctx.opponent)
  },
  ai: { value: 4 },
  art: {
    subject:
      'Rift-Touched Squire: a towering elderly dwarf woman with tan skin, salt-and-pepper hair in cornrows and a dusting of freckles, wearing a tricorn hat, dressed in a wool shawl hung with tiny bells, carrying an oversized shield, with calm focus, tangerine accents, time rift wanderer style'
  }
})
