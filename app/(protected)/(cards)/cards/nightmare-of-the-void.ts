import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffTribe, poison } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'nightmare-of-the-void',
  type: 'ally',
  name: 'Nightmare of the Void',
  text: 'When it dies: your Horrors gain +1 attack and +1 health. Its ability is paid with energy (⚡).',
  faction: 'void',
  restriction: { factions: ['void'], sides: ['eclipse'] },
  rarity: 'uncommon',
  element: 'shadow',
  resist: ['shadow'],
  weak: ['sonic'],
  price: 160,
  cost: 4,
  tribe: 'horror',
  attack: 3,
  health: 4,
  onDeath(ctx) {
    buffTribe(ctx, ctx.owner, 'horror', 1, 1)
  },
  ability: {
    name: 'Nightmare',
    text: 'Poison an enemy ally (2).',
    cost: 1,
    resource: 'energy',
    targets: ['enemyAlly'],
    activate(ctx) {
      poison(ctx, ctx.targets[0], 2)
    },
    ai: { tags: [] }
  },
  ai: { value: 4, tags: ['buff', 'tribe'] },
  art: {
    subject:
      'Nightmare of the Void: a nightmare with translucent purple membranes and dozens of blinking eyes, prowling low, teal accents, dark end-of-time void style'
  }
})
