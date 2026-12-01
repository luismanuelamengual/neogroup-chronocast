import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, healHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'insight-of-still-waters',
  type: 'ability',
  subtype: 'program',
  name: 'Insight of Still Waters',
  text: 'Your hero heals 4, or 8 if you have no allies.',
  flavor: 'Calm water shows the clearest future.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'common',
  price: 40,
  cost: 2,
  onPlay(ctx) {
    healHero(ctx, alliesOf(ctx, ctx.owner).length === 0 ? 8 : 4)
  },
  ai: { value: 1, tags: ['heal'] },
  art: {
    subject:
      'Insight of Still Waters: a giant glowing eye opening in the sky, over rooftops at night, swirling around the center, magenta accents, mystic healer style'
  }
})
