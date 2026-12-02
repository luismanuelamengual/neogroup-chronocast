import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { banishFromDiscard, damageEnemyHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'soul-tithe',
  type: 'ability',
  subtype: 'ritual',
  name: 'Soul Tithe',
  text: 'Each player banishes the last 3 cards of their discard pile. Deal 2 shadow damage to the enemy hero for each enemy card banished.',
  faction: 'void',
  restriction: { factions: ['void'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  onPlay(ctx) {
    banishFromDiscard(ctx, ctx.owner, 3)
    damageEnemyHero(ctx, 2 * banishFromDiscard(ctx, ctx.opponent, 3), 'shadow')
  },
  ai: { value: 3, tags: ['control', 'aggro'] },
  art: {
    subject:
      'Soul Tithe: ghostly coins and souls drifting from two piles of bones into a black chalice, close-up, acid green accents, dark end-of-time void style'
  }
})
