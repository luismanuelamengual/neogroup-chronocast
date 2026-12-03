import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, isTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'wandering-mist',
  type: 'ally',
  name: 'Wandering Mist',
  text: 'When another Elemental of yours enters: it gains +1 attack and +1 health.',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  element: 'water',
  resist: ['water'],
  weak: ['lightning'],
  price: 50,
  cost: 3,
  tribe: 'elemental',
  keywords: ['shield'],
  attack: 2,
  health: 2,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'elemental')) {
      buff(ctx, ally, 1, 1)
    }
  },
  ai: { value: 3, tags: ['buff', 'tribe'] },
  art: {
    subject:
      'Wandering Mist: an elemental mist with a swirling vortex shape made of silver wind streams, standing proud on a rock, time rift wanderer style'
  }
})
