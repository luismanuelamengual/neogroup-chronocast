import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { grantKeyword, healAllAllies, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'phalanx-oath',
  type: 'artifact',
  name: 'Phalanx Oath',
  text: 'At the start of each phase: your allies heal 1.',
  flavor: 'Together we stand. Alone we fall.',
  faction: 'bronze',
  restriction: { factions: ['bronze'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  onPhaseStart(ctx) {
    healAllAllies(ctx, ctx.owner, 1)
  },
  ability: {
    name: 'Oath',
    text: 'An ally of yours gains Guardian.',
    cost: 4,
    targets: ['friendlyAlly'],
    activate(ctx) {
      const unit = unitAt(ctx, ctx.targets[0])

      if (unit) {
        grantKeyword(ctx, unit, 'guardian')
      }
    },
    ai: { tags: [] }
  },
  ai: { value: 3, tags: ['defense'] },
  art: {
    subject:
      'Phalanx Oath: a row of interlocked bronze shields carved into a stone tablet, an oath inscribed above them, warm sunset light, gold accents, ancient bronze-age empire style'
  }
})
