import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { gainEnergy, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'sundial-of-borrowed-hours',
  type: 'artifact',
  name: 'Sundial of Borrowed Hours',
  text: 'At the start of each phase: your hero gains 1 energy. (3 uses)',
  faction: 'clockwork',
  restriction: { factions: ['clockwork', 'bronze'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  charges: 3,
  onPhaseStart(ctx) {
    gainEnergy(ctx, ctx.owner, 1)
    spendCharge(ctx)
  },
  ai: { value: 4, tags: ['energy'] },
  art: {
    subject:
      'Sundial of Borrowed Hours: an ancient sundial made of gilded marble, standing on a hilltop at dusk, framed by drifting embers, ivory accents, steampunk steam era style'
  }
})
