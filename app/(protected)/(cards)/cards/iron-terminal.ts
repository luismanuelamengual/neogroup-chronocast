import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies, repairArmor, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'iron-terminal',
  type: 'artifact',
  name: 'Iron Terminal',
  text: 'At the start of each phase: your armor gains +1 durability and your allies heal 1. (4 uses)',
  flavor: 'Old hardware, still dangerous.',
  faction: 'clockwork',
  restriction: { factions: ['clockwork', 'neon'] },
  rarity: 'rare',
  price: 360,
  cost: 3,
  charges: 4,
  onPhaseStart(ctx) {
    repairArmor(ctx, ctx.owner, 1)
    healAllAllies(ctx, ctx.owner, 1)
    spendCharge(ctx)
  },
  ai: { value: 3, tags: ['defense'] },
  art: {
    subject:
      'Iron Terminal: an ancient terminal made of copper with green patina, standing on a floating rock, framed by drifting embers, turquoise accents, warrior style'
  }
})
