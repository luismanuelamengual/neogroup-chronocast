import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageRandomAlly, isTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'bone-knight-of-dying-stars',
  type: 'ally',
  name: 'Bone Knight of Dying Stars',
  text: 'When another Undead of yours enters: deal 2 shadow damage to a random enemy ally.',
  faction: 'void',
  restriction: { factions: ['void'], sides: ['dawn'] },
  rarity: 'uncommon',
  element: 'arcane',
  resist: ['shadow', 'ice'],
  price: 180,
  cost: 4,
  tribe: 'undead',
  keywords: ['retaliate'],
  attack: 6,
  health: 8,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'undead')) {
      damageRandomAlly(ctx, ctx.opponent, 2, 'shadow')
    }
  },
  ai: { value: 4, tags: ['removal', 'tribe'] },
  art: {
    subject:
      'Bone Knight of Dying Stars: a knight with ash-grey skin and exposed ribs, charging head-on, turquoise accents, dark end-of-time void style'
  }
})
