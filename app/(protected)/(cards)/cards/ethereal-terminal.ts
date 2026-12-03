import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, gainChronos, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'ethereal-terminal',
  type: 'artifact',
  name: 'Ethereal Terminal',
  text: 'At the start of each phase: you gain 1 Chronos this phase. (2 uses)',
  flavor: 'It connects to libraries that no longer exist.',
  faction: 'clockwork',
  restriction: { factions: ['clockwork', 'neon'] },
  rarity: 'uncommon',
  price: 140,
  cost: 4,
  charges: 2,
  onPhaseStart(ctx) {
    gainChronos(ctx, ctx.owner, 1)
    spendCharge(ctx)
  },
  ability: {
    name: 'Discharge',
    text: 'Deal 3 damage to an enemy slot.',
    cost: 2,
    targets: ['enemySlot'],
    activate(ctx) {
      damage(ctx, ctx.targets[0], 3)
    },
    ai: { tags: [] }
  },
  ai: { value: 2, tags: ['ramp'] },
  art: {
    subject:
      'Ethereal Terminal: an ancient terminal made of ivory and jade, standing on a floating rock, swirling around the center, gold accents, mage style'
  }
})
