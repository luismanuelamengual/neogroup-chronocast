import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { enhancedAllies, heal, slotOf } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'upgrade-broker',
  type: 'ally',
  name: 'Upgrade Broker',
  text: 'At the end of each phase: if you have 2 or more Enhanced allies, they heal 3.',
  faction: 'neon',
  restriction: { factions: ['neon'] },
  rarity: 'uncommon',
  price: 160,
  cost: 4,
  tribe: 'cyborg',
  attack: 2,
  health: 7,
  onPhaseEnd(ctx) {
    const enhanced = enhancedAllies(ctx, ctx.owner)

    if (enhanced.length >= 2) {
      for (const unit of enhanced) {
        const ref = slotOf(ctx, unit)

        if (ref) {
          heal(ctx, ref, 3)
        }
      }
    }
  },
  ai: { value: 3, tags: ['heal'] },
  art: {
    subject:
      'Upgrade Broker: a slick cyborg dealer opening a briefcase full of glowing implants, full body, gold and cyan accents, neon cyberpunk future style'
  }
})
