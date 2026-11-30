import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesToDeck } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'echoes-of-the-pile',
  type: 'ability',
  subtype: 'ritual',
  name: 'Echoes of the Pile',
  text: 'The last 2 allies of your discard pile go on top of your deck.',
  flavor: 'The dead talk. The Void only has to listen.',
  faction: 'void',
  restriction: { factions: ['void'] },
  rarity: 'uncommon',
  price: 160,
  cost: 2,
  onPlay(ctx) {
    alliesToDeck(ctx, ctx.owner, 2, 'top')
  },
  ai: { value: 2, tags: ['recursion'] },
  art: {
    subject:
      'Echoes of the Pile: a heap of broken bones and armor glowing with violet light, ghostly faces rising from it as whispering echoes, acid green sparks, dark end-of-time void style'
  }
})
