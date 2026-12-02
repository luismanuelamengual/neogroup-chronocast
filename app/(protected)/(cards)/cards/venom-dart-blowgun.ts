import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { poison } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'venom-dart-blowgun',
  type: 'weapon',
  subtype: 'blowgun',
  name: 'Venom Dart Blowgun',
  text: 'When your hero attacks with it: poison the target (3).',
  flavor: 'One breath. One dart. Then the long wait.',
  faction: 'primal',
  restriction: { factions: ['primal'] },
  rarity: 'legendary',
  price: 2160,
  cost: 4,
  attack: 3,
  durability: 4,
  onAttack(ctx, target) {
    poison(ctx, target, 3)
  },
  ai: { value: 4 },
  art: {
    subject:
      'Venom Dart Blowgun: a single long blowgun of dark reed bound with vine, a green-tipped dart dripping venom beside it, on mossy jungle stones, diagonal dynamic composition, emerald accents, prehistoric jungle era style'
  }
})
