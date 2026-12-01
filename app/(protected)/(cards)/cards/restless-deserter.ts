import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { gainEnergy } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'restless-deserter',
  type: 'ally',
  name: 'Restless Deserter',
  text: 'When it enters: your hero gains 1 energy.',
  flavor: 'She left the war. The war did not leave her.',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  price: 60,
  cost: 4,
  keywords: ['guardian', 'retaliate'],
  attack: 3,
  health: 10,
  onEnter(ctx) {
    gainEnergy(ctx, ctx.owner, 1)
  },
  ai: { value: 4 },
  art: {
    subject:
      'Restless Deserter: a muscular young lizardfolk woman with olive scales and a jeweled brow piercing, wearing a feathered cap, dressed in a patchwork coat stitched from fabrics of many centuries, dragging a broken standard, with a mischievous wink, violet accents, time rift wanderer style'
  }
})
