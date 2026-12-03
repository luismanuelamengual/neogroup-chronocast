import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { poison } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'bone-rattler',
  type: 'ally',
  name: 'Bone Rattler',
  text: 'When it dies: poison the enemy hero (3). Its ability is paid with energy (⚡).',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  price: 60,
  cost: 4,
  tribe: 'undead',
  attack: 2,
  health: 3,
  onDeath(ctx) {
    poison(ctx, { player: ctx.opponent, slot: 'hero' }, 3)
  },
  ability: {
    name: 'Rattle',
    text: 'Poison an enemy ally (2).',
    cost: 1,
    resource: 'energy',
    targets: ['enemyAlly'],
    activate(ctx) {
      poison(ctx, ctx.targets[0], 2)
    },
    ai: { tags: [] }
  },
  ai: { value: 3 },
  art: {
    subject:
      'Bone Rattler: a rattling skeleton draped in rotting cloth shaking a gourd full of finger bones, green fumes, dark ritual mood'
  }
})
