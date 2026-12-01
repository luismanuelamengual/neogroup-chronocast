import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'flask-of-dawn',
  type: 'item',
  name: 'Flask of the Void',
  text: 'Draw the first Elemental of your deck.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  onPlay(ctx) {
    seekTribe(ctx, ctx.owner, 'elemental')
  },
  ai: { value: 3, tags: ['tribe'] },
  art: {
    subject:
      'Flask of the Void: a small flask made of crystal and silver filigree, on a workbench with tools, centered and seen from slightly below, lime green accents, time rift wanderer style'
  }
})
