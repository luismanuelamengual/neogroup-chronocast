import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesToHand } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'herald-of-first-light',
  type: 'ally',
  name: 'Herald of the Wild Court',
  text: 'When it enters: put the first ally of your discard pile in your hand.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'rare',
  price: 420,
  cost: 5,
  tribe: 'fae',
  keywords: ['flying'],
  attack: 6,
  health: 12,
  onEnter(ctx) {
    alliesToHand(ctx, ctx.owner, 1)
  },
  ai: { value: 3 },
  art: {
    subject:
      'Herald of the Wild Court: a radiant winged fae herald blowing a golden trumpet, a spectral warrior stepping out of the light behind it, mystic healer style'
  }
})
