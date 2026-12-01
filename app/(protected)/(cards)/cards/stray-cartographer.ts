import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekType } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'stray-cartographer',
  type: 'ally',
  name: 'Stray Cartographer',
  text: 'When it enters: put the first item of your deck on top of it.',
  flavor: 'His maps are wrong, but they are wrong beautifully.',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  price: 40,
  cost: 2,
  attack: 2,
  health: 5,
  onEnter(ctx) {
    seekType(ctx, ctx.owner, 'item', 'top')
  },
  ai: { value: 2, tags: ['aggro', 'ramp'] },
  art: {
    subject:
      'Stray Cartographer: a lanky elderly catfolk man with silver hair in a messy bun, mutton chops and a gap-toothed grin, wearing a feathered cap, dressed in a colonial explorer jacket covered in pockets, unrolling a living map of shifting lands, with grim determination, teal accents, time rift wanderer style'
  }
})
