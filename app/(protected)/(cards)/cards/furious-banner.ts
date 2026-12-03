import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, buff, buffThisPhaseAt, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'furious-banner',
  type: 'artifact',
  name: 'Furious Banner',
  text: 'At the start of each phase: your allies with Guardian gain +1 attack. (3 uses)',
  faction: 'bronze',
  restriction: { sides: ['eclipse'] },
  rarity: 'uncommon',
  price: 180,
  cost: 3,
  charges: 3,
  onPhaseStart(ctx) {
    for (const unit of alliesOf(ctx, ctx.owner)) {
      if (unit.keywords.includes('guardian')) {
        buff(ctx, unit, 1, 0)
      }
    }

    spendCharge(ctx)
  },
  ability: {
    name: 'Rally',
    text: 'An ally of yours gains +2 attack this phase.',
    cost: 3,
    targets: ['friendlyAlly'],
    activate(ctx) {
      buffThisPhaseAt(ctx, ctx.targets[0], 2)
    },
    ai: { tags: ['buff'] }
  },
  ai: { value: 4, tags: ['aggro'] },
  art: {
    subject:
      'Furious Banner: an ancient banner made of blackened iron with gold inlay, standing in a ruined temple, framed by drifting embers, amber accents, warrior style'
  }
})
