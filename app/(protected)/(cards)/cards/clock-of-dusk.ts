import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { drainEnergy, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'clock-of-dusk',
  type: 'artifact',
  name: 'Clock of Dusk',
  text: 'Its ability is paid with energy (⚡). At the start of each phase: the enemy hero loses 1 energy. (3 uses)',
  faction: 'clockwork',
  restriction: { factions: ['clockwork', 'void'] },
  rarity: 'common',
  price: 50,
  cost: 2,
  charges: 3,
  onPhaseStart(ctx) {
    drainEnergy(ctx, ctx.opponent, 1)
    spendCharge(ctx)
  },
  ability: {
    name: 'Wind Forward',
    text: 'The enemy hero loses 1 energy. It spends 1 use.',
    cost: 1,
    resource: 'energy',
    spendsUse: true,
    activate(ctx) {
      drainEnergy(ctx, ctx.opponent, 1)
    },
    ai: { tags: [] }
  },
  ai: { value: 2, tags: ['energy'] },
  art: {
    subject:
      'Clock of Dusk: an ancient clock made of gilded marble, standing on a windy cliff, centered and seen from slightly below, tangerine accents, steampunk steam era style'
  }
})
