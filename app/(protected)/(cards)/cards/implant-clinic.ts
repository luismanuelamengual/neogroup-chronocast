import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, enhancedAllies, heal, slotOf, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'implant-clinic',
  type: 'artifact',
  name: 'Implant Clinic',
  text: 'At the start of each phase: a random Enhanced ally of yours heals 4 and gains +1 attack. (3 uses)',
  faction: 'neon',
  restriction: { factions: ['neon'] },
  rarity: 'rare',
  price: 420,
  cost: 3,
  charges: 3,
  onPhaseStart(ctx) {
    const enhanced = enhancedAllies(ctx, ctx.owner)

    if (enhanced.length > 0) {
      const unit = enhanced[Math.floor(ctx.random() * enhanced.length)]
      const ref = slotOf(ctx, unit)

      if (ref) {
        heal(ctx, ref, 4)
      }

      buff(ctx, unit, 1, 0)
      spendCharge(ctx)
    }
  },
  ai: { value: 4, tags: ['buff', 'heal'] },
  art: {
    subject:
      'Implant Clinic: a cramped back-alley cyber clinic with a surgical chair under flickering neon signs, neon cyberpunk future style'
  }
})
