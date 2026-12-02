import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'manacle-of-the-hawk',
  type: 'attachment',
  subtype: 'curse',
  name: 'Manacle of the Hawk',
  text: 'Attach to an enemy ally: each time it attacks, it loses 2 attack.',
  faction: 'void',
  restriction: { factions: ['void'] },
  rarity: 'uncommon',
  element: 'wind',
  price: 180,
  cost: 2,
  targets: ['enemyAlly'],
  onHostAttack(ctx, unit) {
    buff(ctx, unit, -2, 0)
  },
  ai: { value: 4, tags: ['removal'] },
  art: {
    subject:
      'Manacle of the Hawk: an enchanted manacle made of blackened iron with gold inlay, swept by a spiraling gust with leaves, floating above a marble pedestal, seen from above, lime green accents, hunter style'
  }
})
