import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, freeze, freezeAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'firedrake-of-the-arcanum',
  type: 'ally',
  name: 'Firedrake of the Arcanum',
  text: 'When it enters: freeze the enemy ally with the most attack. Its ability is paid with energy (⚡).',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  element: 'fire',
  resist: ['fire'],
  weak: ['ice'],
  price: 180,
  cost: 5,
  tribe: 'drake',
  keywords: ['flying', 'ranged'],
  attack: 4,
  health: 5,
  onEnter(ctx) {
    const strongest = alliesOf(ctx, ctx.opponent).sort((a, b) => ctx.engine.attackOf(b) - ctx.engine.attackOf(a))[0]

    if (strongest) {
      freezeAlly(ctx, strongest)
    }
  },
  ability: {
    name: 'Frost Breath',
    text: 'Freeze an enemy ally.',
    cost: 2,
    resource: 'energy',
    targets: ['enemyAlly'],
    activate(ctx) {
      freeze(ctx, ctx.targets[0])
    },
    ai: { tags: ['control'] }
  },
  ai: { value: 4, tags: ['removal'] },
  art: {
    subject:
      'Firedrake of the Arcanum: a firedrake with iridescent green-purple scales and tattered wings, prowling low, ivory accents, mage style'
  }
})
