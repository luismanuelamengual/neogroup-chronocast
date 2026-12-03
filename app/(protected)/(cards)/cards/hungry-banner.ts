import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAt, damageRandomAlly, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'hungry-banner',
  type: 'artifact',
  name: 'Hungry Banner',
  text: 'At the start of each phase: deal 3 ice damage to a random enemy ally. (3 uses)',
  faction: 'primal',
  restriction: { sides: ['dawn'] },
  rarity: 'rare',
  element: 'ice',
  price: 420,
  cost: 4,
  charges: 3,
  onPhaseStart(ctx) {
    damageRandomAlly(ctx, ctx.opponent, 3)
    spendCharge(ctx)
  },
  ability: {
    name: 'Feast',
    text: 'An ally of yours gains +1 attack and +2 health.',
    cost: 3,
    targets: ['friendlyAlly'],
    activate(ctx) {
      buffAt(ctx, ctx.targets[0], 1, 2)
    },
    ai: { tags: ['buff'] }
  },
  ai: { value: 3, tags: ['removal'] },
  art: {
    subject:
      'Hungry Banner: an ancient banner made of rough stone and sinew, covered in frost and ice crystals, standing in a misty clearing, centered and seen from slightly below, magenta accents, prehistoric jungle era style'
  }
})
