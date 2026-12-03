import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { repairWeapon, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'lantern-of-the-wanderer',
  type: 'artifact',
  name: 'Lantern of the Wanderer',
  text: 'At the start of each phase: your weapon gains +1 durability. (3 uses)',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  charges: 3,
  onPhaseStart(ctx) {
    repairWeapon(ctx, ctx.owner, 1)
    spendCharge(ctx)
  },
  ability: {
    name: 'Stoke',
    text: 'Your weapon gains +1 durability.',
    cost: 1,
    activate(ctx) {
      repairWeapon(ctx, ctx.owner, 1)
    },
    ai: { tags: ['repair'] }
  },
  ai: { value: 3, tags: ['defense'] },
  art: {
    subject:
      'Lantern of the Wanderer: an ancient lantern made of gilded marble, standing in a misty clearing, bursting toward the viewer, tangerine accents, steampunk steam era style'
  }
})
