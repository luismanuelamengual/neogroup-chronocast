import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies, reviveFromDiscard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'luminous-resurrection',
  type: 'ability',
  subtype: 'ritual',
  name: 'Luminous Resurrection',
  text: 'A random ally of your discard pile returns to play and your allies heal 3. Slow.',
  faction: 'void',
  restriction: { factions: ['void'], sides: ['dawn'] },
  rarity: 'epic',
  price: 1300,
  cost: 4,
  speed: 'slow',
  onPlay(ctx) {
    reviveFromDiscard(ctx, ctx.owner)
    healAllAllies(ctx, ctx.owner, 3)
  },
  ai: { value: 7, tags: ['defense', 'revive'] },
  art: {
    subject:
      'Luminous Resurrection: a beam of light lifting from an open grave, in a dark forest clearing, framed by drifting embers, violet accents, mystic healer style'
  }
})
