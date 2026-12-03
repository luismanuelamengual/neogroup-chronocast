import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { draw, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'crimson-moon',
  type: 'artifact',
  name: 'Crimson Moon',
  text: 'At the end of each phase: draw a card. (3 uses)',
  flavor: 'Under a red moon, secrets bleed out on their own.',
  faction: 'primal',
  restriction: { factions: ['primal'] },
  rarity: 'epic',
  price: 1100,
  cost: 2,
  charges: 3,
  onPhaseEnd(ctx) {
    draw(ctx, ctx.owner, 1)
    spendCharge(ctx)
  },
  ai: { value: 2, tags: ['draw'] },
  art: {
    subject:
      'Crimson Moon: a huge blood-red full moon rising over a volcanic jungle, a carved bone and stone totem silhouetted on a cliff below it, crimson light spilling over giant ferns, pterosaurs against the moon, prehistoric jungle era style'
  }
})
