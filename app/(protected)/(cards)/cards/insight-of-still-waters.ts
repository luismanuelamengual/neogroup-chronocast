import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, draw, gainEnergy } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'insight-of-still-waters',
  type: 'ability',
  subtype: 'program',
  name: 'Insight of Still Waters',
  text: 'Draw a card. If you have no allies, your hero gains 1 energy.',
  flavor: 'Calm water shows the clearest future.',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  price: 40,
  cost: 2,
  onPlay(ctx) {
    draw(ctx, ctx.owner, 1)

    if (alliesOf(ctx, ctx.owner).length === 0) {
      gainEnergy(ctx, ctx.owner, 1)
    }
  },
  ai: { value: 1, tags: ['draw'] },
  art: {
    subject:
      'Insight of Still Waters: a giant glowing eye opening in the sky, over rooftops at night, swirling around the center, magenta accents, mystic healer style'
  }
})
