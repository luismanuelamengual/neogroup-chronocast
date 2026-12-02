import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, isTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'banshee-of-light',
  type: 'ally',
  name: 'Banshee of Ashes',
  text: 'When another Undead of yours enters: it gains +1 attack and +1 health.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  element: 'sonic',
  resist: ['shadow', 'ice'],
  price: 50,
  cost: 3,
  tribe: 'undead',
  attack: 2,
  health: 2,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'undead')) {
      buff(ctx, ally, 1, 1)
    }
  },
  ai: { value: 3, tags: ['buff', 'tribe'] },
  art: {
    subject:
      'Banshee of Ashes: a banshee with translucent blue ectoplasm and rusted chains, circling warily, rose pink accents, mystic healer style'
  }
})
