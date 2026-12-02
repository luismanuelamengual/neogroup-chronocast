import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies } from '@/app/(protected)/(engine)/effects'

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
  ai: { value: 3, tags: ['defense'] },
  art: {
    subject:
      'Phalanx Oath: a row of interlocked bronze shields carved into a stone tablet, an oath inscribed above them, warm sunset light, gold accents, ancient bronze-age empire style'
  }
})
