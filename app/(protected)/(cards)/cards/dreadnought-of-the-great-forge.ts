import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, damageEnemyHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'dreadnought-of-the-great-forge',
  type: 'ally',
  name: 'Dreadnought of the Great Forge',
  text: 'At the start of each phase: it gains +1 attack and +1 health, and deal 2 damage to the enemy hero.',
  flavor: 'Every phase the forge feeds it a little more iron.',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'], sides: ['dawn'] },
  rarity: 'legendary',
  price: 2400,
  cost: 7,
  tribe: 'automaton',
  keywords: ['shield'],
  attack: 8,
  health: 14,
  onPhaseStart(ctx) {
    buffSelf(ctx, 1, 1)
    damageEnemyHero(ctx, 2)
  },
  ai: { value: 7, tags: ['buff'] },
  art: {
    subject:
      'Dreadnought of the Great Forge: a massive walking iron war machine with brass boilers and glowing furnace vents, stomping out of a smoking foundry, steampunk steam era style'
  }
})
