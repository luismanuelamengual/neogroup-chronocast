import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, buff, healHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'bold-blessing',
  type: 'ability',
  subtype: 'instinct',
  name: 'Bold Blessing',
  text: 'Your hero heals 10. Your Guardian allies gain +2 health.',
  flavor: 'Fortune favors the loud.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'legendary',
  price: 2240,
  cost: 4,
  onPlay(ctx) {
    healHero(ctx, 10)

    for (const unit of alliesOf(ctx, ctx.owner).filter((ally) => ally.keywords.includes('guardian'))) {
      buff(ctx, unit, 0, 2)
    }
  },
  ai: { value: 6, tags: ['heal'] },
  art: {
    subject:
      'Bold Blessing: a halo of soft light over an empty altar, above a calm lake at dusk, diagonal dynamic composition, crimson accents, prehistoric jungle era style'
  }
})
