import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { heal, healAllAllies, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'repair-bay',
  type: 'artifact',
  name: 'Repair Bay',
  text: 'At the start of each phase: your allies heal 2. (3 uses)',
  faction: 'clockwork',
  restriction: { sides: ['eclipse'] },
  rarity: 'rare',
  price: 450,
  cost: 3,
  charges: 3,
  onPhaseStart(ctx) {
    healAllAllies(ctx, ctx.owner, 2)
    spendCharge(ctx)
  },
  ability: {
    name: 'Repair',
    text: 'An ally of yours heals 5.',
    cost: 2,
    targets: ['friendlyAlly'],
    activate(ctx) {
      heal(ctx, ctx.targets[0], 5)
    },
    ai: { tags: [] }
  },
  ai: { value: 2, tags: ['heal'] },
  art: {
    subject:
      'Repair Bay: a workshop bay with robotic arms welding and patching a dented automaton, steampunk clockwork era style'
  }
})
