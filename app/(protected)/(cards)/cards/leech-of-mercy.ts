import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { isHost } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'leech-of-mercy',
  type: 'attachment',
  subtype: 'curse',
  name: 'Leech of Mercy',
  text: 'Attach to an enemy ally: every damage it takes is 3 higher.',
  flavor: 'It takes the pain away. And a little more.',
  faction: 'void',
  restriction: { factions: ['void'], sides: ['dawn'] },
  rarity: 'uncommon',
  price: 140,
  cost: 3,
  targets: ['enemyAlly'],
  modifyDamage(ctx, target, amount) {
    return isHost(ctx, target) ? amount + 3 : amount
  },
  ai: { value: 5, tags: ['removal'] },
  art: {
    subject:
      'Leech of Mercy: an enchanted leech made of gilded marble, on a mossy rock, seen from above, emerald accents, mystic healer style'
  }
})
