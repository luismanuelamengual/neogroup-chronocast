import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, freezeAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'leviathan-of-frozen-time',
  type: 'ally',
  name: 'Leviathan of Frozen Time',
  text: 'When it enters: freeze every enemy ally.',
  flavor: 'Where it swims through the sky, the moment stops.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'legendary',
  element: 'ice',
  price: 2400,
  cost: 7,
  tribe: 'elemental',
  keywords: ['flying'],
  attack: 12,
  health: 16,
  onEnter(ctx) {
    for (const unit of alliesOf(ctx, ctx.opponent)) {
      freezeAlly(ctx, unit)
    }
  },
  ai: { value: 7, tags: ['defense'] },
  art: {
    subject:
      'Leviathan of Frozen Time: a vast crystalline sky whale made of ice and clock gears gliding over a frozen landscape, time rift wanderer style'
  }
})
