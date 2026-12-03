import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, drainEnergy } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'encrypted-mech',
  type: 'ally',
  name: 'Encrypted Mech',
  text: 'When it enters: the enemy hero loses 1 energy. Its ability is paid with energy (⚡).',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['eclipse'] },
  rarity: 'common',
  weak: ['lightning'],
  price: 60,
  cost: 4,
  tribe: 'cyborg',
  keywords: ['stealth'],
  attack: 3,
  health: 5,
  onEnter(ctx) {
    drainEnergy(ctx, ctx.opponent, 1)
  },
  ability: {
    name: 'Pulse',
    text: 'Deal 3 lightning damage to an enemy slot.',
    cost: 1,
    resource: 'energy',
    targets: ['enemySlot'],
    activate(ctx) {
      damage(ctx, ctx.targets[0], 3, 'lightning')
    },
    ai: { tags: [] }
  },
  ai: { value: 4, tags: ['control'] },
  art: {
    subject:
      'Encrypted Mech: a mech built of chrome with cyan light strips, with a glowing furnace heart, standing guard, neon cyberpunk future style'
  }
})
