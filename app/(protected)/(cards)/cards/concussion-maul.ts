import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { stunAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'concussion-maul',
  type: 'weapon',
  subtype: 'mace',
  name: 'Concussion Maul',
  text: 'When your hero attacks an ally with it: stun that ally.',
  flavor: 'It does not need to kill. It needs you to stop.',
  faction: 'bronze',
  restriction: { factions: ['bronze'] },
  rarity: 'rare',
  price: 500,
  cost: 4,
  attack: 5,
  durability: 3,
  onAttack(ctx, target) {
    if (target.slot !== 'hero') {
      stunAt(ctx, target)
    }
  },
  ai: { value: 5, tags: ['control'] },
  art: {
    subject:
      'Concussion Maul: a single massive two-handed maul with a blunt bronze head ringed by shockwave lines, on cracked arena sand, close-up filling the frame, magenta accents, warrior style'
  }
})
