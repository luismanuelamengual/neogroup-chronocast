import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { freeze } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'staff-of-the-long-winter',
  type: 'weapon',
  subtype: 'staff',
  name: 'Staff of the Long Winter',
  text: 'When your hero attacks with it: freeze the target.',
  flavor: 'Heroes and beasts alike learn to stand still.',
  faction: 'arcane',
  restriction: { factions: ['arcane'] },
  rarity: 'epic',
  price: 1250,
  cost: 4,
  attack: 5,
  durability: 3,
  onAttack(ctx, target) {
    freeze(ctx, target)
  },
  ai: { value: 5, tags: ['control'] },
  art: {
    subject:
      'Staff of the Long Winter: a single tall staff of pale silver crowned with a jagged ice crystal, breathing cold mist and snowflakes, on a frozen stone floor, centered and seen from slightly below, teal accents, mage style'
  }
})
