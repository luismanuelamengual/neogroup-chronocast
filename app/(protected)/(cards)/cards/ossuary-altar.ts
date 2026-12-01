import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageEnemyHero, isCursed, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'ossuary-altar',
  type: 'artifact',
  name: 'Ossuary Altar',
  text: 'When an enemy ally that has a curse dies: deal 3 shadow damage to the enemy hero. (3 uses)',
  faction: 'void',
  restriction: { factions: ['void'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  charges: 3,
  onEnemyAllyDeath(ctx, unit) {
    if (isCursed(unit)) {
      damageEnemyHero(ctx, 3, 'shadow')
      spendCharge(ctx)
    }
  },
  ai: { value: 4, tags: ['aggro'] },
  art: {
    subject:
      'Ossuary Altar: a stone altar built from stacked skulls with black candles burning on top, dark end-of-time void style'
  }
})
