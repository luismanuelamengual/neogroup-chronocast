import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, buff, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'rift-touched-idol',
  type: 'artifact',
  name: 'Rift-Touched Idol',
  text: 'At the start of each phase: your Guardian allies gain +3 health. (3 uses)',
  flavor: 'Worshipped in seven eras at once.',
  faction: 'neutral',
  restriction: {},
  rarity: 'rare',
  price: 490,
  cost: 3,
  charges: 3,
  onPhaseStart(ctx) {
    for (const unit of alliesOf(ctx, ctx.owner).filter((ally) => ally.keywords.includes('guardian'))) {
      buff(ctx, unit, 0, 3)
    }

    spendCharge(ctx)
  },
  ai: { value: 4, tags: ['buff'] },
  art: {
    subject:
      'Rift-Touched Idol: an ancient idol made of blue steel with silver runes, standing on a floating rock, dramatic backlight, magenta accents, time rift wanderer style'
  }
})
