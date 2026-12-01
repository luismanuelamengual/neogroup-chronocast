import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageEnemyHero, discardSize } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'lich-apprentice',
  type: 'ally',
  name: 'Lich Apprentice',
  text: 'When it enters: if your discard pile has 10 or more cards, deal 4 shadow damage to the enemy hero.',
  faction: 'void',
  restriction: { factions: ['void'] },
  rarity: 'common',
  price: 60,
  cost: 3,
  tribe: 'undead',
  attack: 3,
  health: 6,
  onEnter(ctx) {
    if (discardSize(ctx, ctx.owner) >= 10) {
      damageEnemyHero(ctx, 4, 'shadow')
    }
  },
  ai: { value: 4 },
  art: {
    subject:
      'Lich Apprentice: a young skeletal mage reading a tome bound in skin by candlelight, full body, pale violet accents, dark end-of-time void style'
  }
})
