import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { discardSize, healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'gentle-return',
  type: 'ability',
  subtype: 'ritual',
  name: 'Gentle Return',
  text: 'Your allies heal 1 for each card in your discard pile (up to 8). Slow.',
  faction: 'void',
  restriction: { factions: ['void'], sides: ['dawn'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  speed: 'slow',
  onPlay(ctx) {
    healAllAllies(ctx, ctx.owner, Math.min(8, discardSize(ctx, ctx.owner)))
  },
  ai: { value: 4, tags: ['defense', 'revive'] },
  art: {
    subject:
      'Gentle Return: a swirling vortex pulling objects backward in time, over a stormy battlefield, close-up filling the frame, scarlet accents, mystic healer style'
  }
})
