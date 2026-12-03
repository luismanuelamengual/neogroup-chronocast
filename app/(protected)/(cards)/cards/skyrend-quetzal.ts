import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageEnemyHero, damageRandomAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'skyrend-quetzal',
  type: 'ally',
  name: 'Skyrend Quetzal',
  text: 'When it enters: deal 9 damage to a random enemy ally and deal 3 damage to the enemy hero.',
  flavor: 'Its shadow is the last thing the herd ever sees.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['eclipse'] },
  rarity: 'legendary',
  price: 1600,
  cost: 7,
  tribe: 'saurian',
  keywords: ['flying'],
  attack: 11,
  health: 13,
  onEnter(ctx) {
    damageRandomAlly(ctx, ctx.opponent, 9)
    damageEnemyHero(ctx, 3)
  },
  ai: { value: 7, tags: ['removal'] },
  art: {
    subject:
      'Skyrend Quetzal: an enormous feathered pterosaur with a crimson crest diving out of storm clouds above a prehistoric jungle, wings spread wide, prehistoric jungle era style'
  }
})
