import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { neighbors, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'temple-keeper-of-the-sun-temple',
  type: 'ally',
  name: 'Temple Keeper of the Sun Temple',
  text: 'Every damage the allies next to it take is 3 lower.',
  flavor: 'The sun rises when he says so.',
  faction: 'bronze',
  restriction: { sides: ['dawn'] },
  rarity: 'legendary',
  element: 'light',
  resist: ['light'],
  price: 2400,
  cost: 7,
  tribe: 'oracle',
  keywords: ['guardian'],
  attack: 10,
  health: 22,
  modifyDamage(ctx, target, amount) {
    const unit = unitAt(ctx, target)

    return unit && neighbors(ctx).some((other) => other.uid === unit.uid) ? Math.max(0, amount - 3) : amount
  },
  ai: { value: 6 },
  art: {
    subject:
      'Temple Keeper of the Sun Temple: a lanky young man with olive skin, chestnut hair slicked back, a braided beard and war paint stripes, wearing a laurel wreath, dressed in a sea-green himation with pearl strands, holding a ring of iron keys, with a sly grin, scarlet accents, ancient bronze-age empire style'
  }
})
