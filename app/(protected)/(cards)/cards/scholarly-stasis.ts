import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { freeze, recharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'scholarly-stasis',
  type: 'ability',
  subtype: 'gadget',
  name: 'Scholarly Stasis',
  text: 'Freeze an enemy ally and your artifacts gain 1 use.',
  faction: 'clockwork',
  restriction: { factions: ['clockwork', 'arcane'] },
  rarity: 'rare',
  element: 'time',
  price: 300,
  cost: 3,
  targets: ['enemyAlly'],
  onPlay(ctx) {
    freeze(ctx, ctx.targets[0])
    recharge(ctx, 'all', 1)
  },
  ai: { value: 3, tags: ['aggro', 'removal'] },
  art: {
    subject:
      'Scholarly Stasis: a clock frozen inside a floating crystal, its hands stopped, surrounded by floating clock hands and glowing sand, in a dark forest clearing, swirling around the center, scarlet accents, mage style'
  }
})
