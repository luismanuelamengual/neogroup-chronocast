import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'charm-of-the-vanguard',
  type: 'attachment',
  subtype: 'charm',
  name: 'Charm of the Vanguard',
  text: 'Attach to an ally of yours: it gains +1 attack, +4 health and Guardian. When it dies, your allies gain +1 health.',
  faction: 'bronze',
  restriction: { factions: ['bronze'] },
  rarity: 'uncommon',
  price: 160,
  cost: 2,
  keywords: ['guardian'],
  attack: 1,
  health: 4,
  targets: ['friendlyAlly'],
  onHostDeath(ctx) {
    buffAllies(ctx, ctx.owner, 0, 1)
  },
  ai: { value: 3, tags: ['buff'] },
  art: {
    subject:
      'Charm of the Vanguard: an enchanted charm made of gilded marble, floating above a marble pedestal, seen from above, teal accents, warrior style'
  }
})
