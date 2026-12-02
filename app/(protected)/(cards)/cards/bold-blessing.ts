import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, buff, healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'bold-blessing',
  type: 'ability',
  subtype: 'instinct',
  name: 'Bold Blessing',
  text: 'Your allies heal 5. Your Guardian allies gain +3 health.',
  flavor: 'Fortune favors the loud.',
  faction: 'neutral',
  restriction: {},
  rarity: 'epic',
  price: 1200,
  cost: 3,
  onPlay(ctx) {
    healAllAllies(ctx, ctx.owner, 5)

    for (const unit of alliesOf(ctx, ctx.owner).filter((ally) => ally.keywords.includes('guardian'))) {
      buff(ctx, unit, 0, 3)
    }
  },
  ai: { value: 6, tags: ['defense'] },
  art: {
    subject:
      'Bold Blessing: a halo of soft light over an empty altar, above a calm lake at dusk, diagonal dynamic composition, crimson accents, prehistoric jungle era style'
  }
})
