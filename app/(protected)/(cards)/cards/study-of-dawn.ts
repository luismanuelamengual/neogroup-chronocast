import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies, healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'study-of-dawn',
  type: 'ability',
  subtype: 'program',
  name: 'Study of Dawn',
  text: 'Your allies heal 3 and gain +1 health.',
  flavor: 'Learn from the light before it rises.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'uncommon',
  price: 140,
  cost: 2,
  onPlay(ctx) {
    healAllAllies(ctx, ctx.owner, 3)
    buffAllies(ctx, ctx.owner, 0, 1)
  },
  ai: { value: 2, tags: ['heal'] },
  art: {
    subject:
      'Study of Dawn: an open book with glowing pages flipping by themselves, over a desert of red dunes, close-up filling the frame, emerald accents, time rift wanderer style'
  }
})
