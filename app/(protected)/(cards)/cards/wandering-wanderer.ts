import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'wandering-wanderer',
  type: 'ally',
  name: 'Wandering Wanderer',
  text: '',
  flavor: 'Even he does not know where he is going.',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  price: 60,
  cost: 3,
  keywords: ['agile'],
  attack: 4,
  health: 3,
  ability: {
    name: 'Rest',
    text: 'Your hero heals 3.',
    cost: 2,
    activate(ctx) {
      healHero(ctx, 3)
    },
    ai: { tags: ['heal'] }
  },
  ai: { value: 4 },
  art: {
    subject:
      'Wandering Wanderer: a petite young foxfolk man with honey blond hair cropped short, a braided beard and sharp cheekbones, wearing a knotted bandana, dressed in a Renaissance doublet with mismatched armor pieces, leaning on a carved walking staff, with a confident smirk, turquoise accents, time rift wanderer style'
  }
})
