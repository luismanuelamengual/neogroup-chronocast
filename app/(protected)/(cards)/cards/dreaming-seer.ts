import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'dreaming-seer',
  type: 'ally',
  name: 'Dreaming Seer',
  text: 'At the start of each phase: if you have fewer cards in hand than the enemy, your allies heal 2.',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  resist: ['light'],
  price: 160,
  cost: 4,
  tribe: 'oracle',
  keywords: ['shield'],
  attack: 5,
  health: 6,
  onPhaseStart(ctx) {
    if (ctx.engine.player(ctx.owner).hand.length < ctx.engine.player(ctx.opponent).hand.length) {
      healAllAllies(ctx, ctx.owner, 2)
    }
  },
  ai: { value: 3, tags: ['defense'] },
  art: {
    subject:
      'Dreaming Seer: a broad-shouldered elderly man with pale skin, silver hair in a sharp bob, heavy stubble and a dusting of freckles, wearing a laurel wreath, dressed in linen robes painted with eye symbols, gazing into a bowl of water, with a fierce scowl, teal accents, mystic healer style'
  }
})
