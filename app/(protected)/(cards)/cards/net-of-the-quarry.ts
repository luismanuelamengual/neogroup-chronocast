import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, markPreyAlly, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'net-of-the-quarry',
  type: 'trap',
  name: 'Net of the Quarry',
  text: 'When an enemy ally is summoned: deal 3 damage to it and it becomes your Prey.',
  flavor: 'What falls in, stays in.',
  faction: 'primal',
  restriction: { factions: ['primal'] },
  rarity: 'uncommon',
  price: 120,
  cost: 2,
  speed: 'instant',
  trigger: 'enemySummon',
  onTrigger(ctx, event) {
    if (event.unit) {
      const unit = unitAt(ctx, event.unit)

      damage(ctx, event.unit, 3)

      if (unit) {
        markPreyAlly(ctx, unit)
      }
    }
  },
  ai: { value: 2, tags: ['trap'] },
  art: {
    subject:
      'Net of the Quarry: a weighted rope net hidden under leaves, about to spring, framed by drifting embers, tangerine accents, hunter style'
  }
})
