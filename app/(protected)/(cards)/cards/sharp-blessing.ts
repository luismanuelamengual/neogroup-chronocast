import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'sharp-blessing',
  type: 'attachment',
  subtype: 'charm',
  name: 'Sharp Blessing',
  text: 'Attach to an ally of yours: it gains +1 attack and +4 health. When that ally dies: your allies gain +1 health.',
  faction: 'neutral',
  restriction: {},
  rarity: 'rare',
  price: 340,
  cost: 3,
  keywords: ['ranged'],
  attack: 1,
  health: 4,
  targets: ['friendlyAlly'],
  onHostDeath(ctx) {
    buffAllies(ctx, ctx.owner, 0, 1)
  },
  ai: { value: 3, tags: ['buff'] },
  art: {
    subject:
      'Sharp Blessing: an enchanted blessing made of crystal and silver filigree, on a fur rug, centered and seen from slightly below, emerald accents, hunter style'
  }
})
