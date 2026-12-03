import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, draw, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'lucky-shrine',
  type: 'artifact',
  name: 'Lucky Shrine',
  text: 'At the start of each phase: deal 3 shadow damage to the enemy hero and 1 to yours. (3 uses)',
  faction: 'neutral',
  restriction: {},
  rarity: 'rare',
  price: 540,
  cost: 3,
  charges: 3,
  onPhaseStart(ctx) {
    damage(ctx, { player: ctx.opponent, slot: 'hero' }, 3, 'shadow')
    damage(ctx, { player: ctx.owner, slot: 'hero' }, 1, 'shadow')
    spendCharge(ctx)
  },
  ability: {
    name: 'Tempt Fate',
    text: 'Your hero takes 3 shadow damage. Draw a card.',
    cost: 3,
    heroCost: 3,
    activate(ctx) {
      draw(ctx, ctx.owner, 1)
    },
    ai: { tags: ['draw'] }
  },
  ai: { value: 5, tags: ['removal'] },
  art: {
    subject:
      'Lucky Shrine: an ancient shrine made of rusted iron and chains, standing in a torchlit hall, swirling around the center, scarlet accents, time rift wanderer style'
  }
})
