import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'sanctuary-bell',
  type: 'artifact',
  name: 'Sanctuary Bell',
  text: 'At the start of each phase: if your hero has more health than the enemy hero, your allies heal 2. (4 uses)',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'uncommon',
  price: 130,
  cost: 2,
  charges: 4,
  onPhaseStart(ctx) {
    if (ctx.engine.player(ctx.owner).hero.health > ctx.engine.player(ctx.opponent).hero.health) {
      healAllAllies(ctx, ctx.owner, 2)
    }

    spendCharge(ctx)
  },
  ai: { value: 3, tags: ['heal'] },
  art: {
    subject:
      'Sanctuary Bell: a great bronze bell hanging in a white stone bell tower, sunrise behind it, doves taking off, mystic healer style'
  }
})
