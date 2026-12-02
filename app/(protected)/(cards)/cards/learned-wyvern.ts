import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, isTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'learned-wyvern',
  type: 'ally',
  name: 'Learned Wyvern',
  text: 'When another Drake of yours enters: it gains +1 attack and +1 health.',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  resist: ['fire'],
  weak: ['ice'],
  price: 40,
  cost: 2,
  tribe: 'drake',
  attack: 1,
  health: 2,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'drake')) {
      buff(ctx, ally, 1, 1)
    }
  },
  ai: { value: 2, tags: ['buff', 'tribe'] },
  art: {
    subject:
      'Learned Wyvern: a wyvern with frost-blue scales and a crown of horns, charging head-on, scarlet accents, mage style'
  }
})
