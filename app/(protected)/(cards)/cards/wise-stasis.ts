import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageAlly, freeze, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'wise-stasis',
  type: 'ability',
  subtype: 'spell',
  name: 'Wise Stasis',
  text: 'Freeze an enemy ally. If it was already frozen, deal 4 arcane damage to it.',
  flavor: 'The wise know when to stop the clock.',
  faction: 'arcane',
  restriction: { factions: ['arcane'] },
  rarity: 'uncommon',
  price: 120,
  cost: 3,
  targets: ['enemyAlly'],
  onPlay(ctx) {
    const unit = unitAt(ctx, ctx.targets[0])
    const wasFrozen = !!unit && ctx.engine.isFrozen(unit)

    freeze(ctx, ctx.targets[0])

    if (unit && wasFrozen) {
      damageAlly(ctx, unit, 4, 'arcane')
    }
  },
  ai: { value: 1, tags: ['removal'] },
  art: {
    subject:
      'Wise Stasis: a clock frozen inside a floating crystal, its hands stopped, in a snowy pass, close-up filling the frame, crimson accents, medieval magic order style'
  }
})
