import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'amber-eyed-blessing',
  type: 'ability',
  subtype: 'instinct',
  name: 'Amber-Eyed Blessing',
  text: 'Your allies gain +2 health.',
  flavor: 'The old spirits watch through amber eyes.',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  price: 60,
  cost: 2,
  onPlay(ctx) {
    buffAllies(ctx, ctx.owner, 0, 2)
  },
  ai: { value: 4, tags: ['buff'] },
  art: {
    subject:
      'Amber-Eyed Blessing: a halo of soft light over an empty altar, over a stormy battlefield, seen from above, lime green accents, prehistoric jungle era style'
  }
})
