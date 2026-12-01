import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seek } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'tonic-of-the-wanderer',
  type: 'item',
  name: 'Tonic of the Wanderer',
  text: 'Draw the first ally or ability of your deck.',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  price: 60,
  cost: 2,
  onPlay(ctx) {
    seek(ctx, ctx.owner, (card) => card.type === 'ally' || card.type === 'ability')
  },
  ai: { value: 4, tags: ['tribe'] },
  art: {
    subject:
      'Tonic of the Wanderer: a small tonic made of blackened iron with gold inlay, on a pile of old coins, swirling around the center, tangerine accents, time rift wanderer style'
  }
})
