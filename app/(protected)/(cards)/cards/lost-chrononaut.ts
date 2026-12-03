import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesToDeck } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'lost-chrononaut',
  type: 'ally',
  name: 'Lost Chrononaut',
  text: '',
  flavor: 'He left in the year 3000. He has not found it since.',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  price: 220,
  cost: 3,
  attack: 4,
  health: 8,
  ability: {
    name: 'Remember',
    text: 'Shuffle the last ally of your discard pile into your deck.',
    cost: 2,
    activate(ctx) {
      alliesToDeck(ctx, ctx.owner, 1, 'shuffle')
    },
    ai: { tags: ['revive'] }
  },
  ai: { value: 7 },
  art: {
    subject:
      'Lost Chrononaut: an athletic young man with tan skin, jet black hair cropped short, a braided beard and a scar across one eye, wearing a knotted bandana, dressed in viking furs over a modern raincoat, adjusting a brass time compass on the wrist, with a booming laugh, magenta accents, time rift wanderer style'
  }
})
