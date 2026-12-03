import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies, poison, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'victors-rampage',
  type: 'artifact',
  name: "Victor's Rampage",
  text: 'When an enemy ally dies: your allies heal 2. (6 uses)',
  flavor: 'Every fallen foe is a breath of life.',
  faction: 'void',
  restriction: { factions: ['void', 'bronze'] },
  rarity: 'uncommon',
  price: 160,
  cost: 4,
  charges: 6,
  onEnemyAllyDeath(ctx) {
    healAllAllies(ctx, ctx.owner, 2)
    spendCharge(ctx)
  },
  ability: {
    name: 'Fury',
    text: 'Your hero takes 2 shadow damage. Poison an enemy ally (2).',
    cost: 0,
    targets: ['enemyAlly'],
    heroCost: 2,
    activate(ctx) {
      poison(ctx, ctx.targets[0], 2)
    },
    ai: { tags: [] }
  },
  ai: { value: 3, tags: ['defense'] },
  art: {
    subject:
      "Victor's Rampage: a blood-red war trophy of crossed blades over a skull, glowing with stolen life force, on a dark altar, close-up filling the frame, crimson accents, dark end-of-time void style"
  }
})
