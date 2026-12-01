import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageAlly, freeze, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'tracking-stasis',
  type: 'ability',
  subtype: 'spell',
  name: 'Tracking Stasis',
  text: 'Freeze an enemy ally. If it has 6 attack or more, deal 3 damage to it.',
  flavor: 'Stop right there. The hunt is over.',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  price: 120,
  cost: 3,
  targets: ['enemyAlly'],
  onPlay(ctx) {
    const unit = unitAt(ctx, ctx.targets[0])

    freeze(ctx, ctx.targets[0])

    if (unit && ctx.engine.attackOf(unit) >= 6) {
      damageAlly(ctx, unit, 3)
    }
  },
  ai: { value: 1, tags: ['removal'] },
  art: {
    subject:
      'Tracking Stasis: a clock frozen inside a floating crystal, its hands stopped, above a calm lake at dusk, close-up filling the frame, turquoise accents, hunter style'
  }
})
