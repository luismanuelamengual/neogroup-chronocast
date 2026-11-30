import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageEnemyHero, discardSize } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'endless-plan',
  type: 'ability',
  subtype: 'ritual',
  name: 'Endless Plan',
  text: 'Deal 2 shadow damage to the enemy hero, or 5 if your discard pile has 10 or more cards.',
  flavor: 'Step one: wait. Step two: wait longer.',
  faction: 'void',
  restriction: { factions: ['void'] },
  rarity: 'uncommon',
  price: 120,
  cost: 1,
  onPlay(ctx) {
    damageEnemyHero(ctx, discardSize(ctx, ctx.owner) >= 10 ? 5 : 2, 'shadow')
  },
  ai: { value: 1, tags: ['aggro'] },
  art: {
    subject:
      'Endless Plan: a battle map table with glowing pieces and arrows, over burning grassland, centered and seen from slightly below, crimson accents, dark end-of-time void style'
  }
})
