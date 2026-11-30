import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'faithful-wanderer',
  type: 'ally',
  name: 'Faithful Wanderer',
  text: 'When it enters: put the first Drifter of your deck on top of it.',
  flavor: 'Lost in time, never in purpose.',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  price: 55,
  cost: 3,
  tribe: 'drifter',
  keywords: ['ranged'],
  attack: 4,
  health: 9,
  onEnter(ctx) {
    seekTribe(ctx, ctx.owner, 'drifter', 'top')
  },
  ai: { value: 3 },
  art: {
    subject:
      'Faithful Wanderer: a stocky elderly owlfolk woman with snow-white feathers and a bandaged forehead, wearing a tricorn hat, dressed in a kimono with brass shoulder plates, leaning on a carved walking staff, with a serene smile, gold accents, time rift wanderer style'
  }
})
