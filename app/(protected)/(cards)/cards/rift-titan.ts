import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageAllAllies, damageEnemyHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'rift-titan',
  type: 'ally',
  name: 'Rift Titan',
  text: 'When it enters: deal 3 damage to every enemy ally. When it dies: deal 6 damage to the enemy hero.',
  flavor: 'The Rift tore open, and something walked out of it.',
  faction: 'neutral',
  restriction: {},
  rarity: 'mythic',
  price: 3000,
  cost: 7,
  tribe: 'elemental',
  attack: 14,
  health: 19,
  onEnter(ctx) {
    damageAllAllies(ctx, ctx.opponent, 3)
  },
  onDeath(ctx) {
    damageEnemyHero(ctx, 6)
  },
  ai: { value: 7, tags: ['removal'] },
  art: {
    subject:
      'Rift Titan: a gigantic elemental titan of cracked stone and swirling time energy stepping out of a glowing rift in the sky, time rift wanderer style'
  }
})
