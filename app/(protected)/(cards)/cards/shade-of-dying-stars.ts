import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageEnemyHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'shade-of-dying-stars',
  type: 'ally',
  name: 'Shade of Dying Stars',
  text: 'When an enemy ally dies: deal 1 shadow damage to the enemy hero. Its ability is paid with energy (⚡).',
  flavor: 'It wears the light of stars already gone.',
  faction: 'void',
  restriction: { factions: ['void'] },
  rarity: 'uncommon',
  element: 'arcane',
  resist: ['shadow'],
  weak: ['sonic'],
  price: 200,
  cost: 3,
  tribe: 'horror',
  attack: 3,
  health: 8,
  onEnemyAllyDeath(ctx) {
    damageEnemyHero(ctx, 1, 'shadow')
  },
  ability: {
    name: 'Fleeting Shadow',
    text: 'Deal 2 shadow damage to the enemy hero.',
    cost: 1,
    resource: 'energy',
    activate(ctx) {
      damageEnemyHero(ctx, 2, 'shadow')
    },
    ai: { tags: [] }
  },
  ai: { value: 5 },
  art: {
    subject:
      'Shade of Dying Stars: a shade with translucent purple membranes and many writhing limbs, pawing the ground, tangerine accents, dark end-of-time void style'
  }
})
