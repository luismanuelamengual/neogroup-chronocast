import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { artifactCount, damageEnemyHero, healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'chronometer',
  type: 'artifact',
  name: 'Chronometer',
  text: 'At the start of each phase: if you have 4 or more artifacts, deal 2 damage to the enemy hero and your allies heal 2.',
  faction: 'clockwork',
  restriction: { sides: ['dawn'] },
  rarity: 'uncommon',
  price: 160,
  cost: 3,
  onPhaseStart(ctx) {
    if (artifactCount(ctx) >= 4) {
      damageEnemyHero(ctx, 2)
      healAllAllies(ctx, ctx.owner, 2)
    }
  },
  ai: { value: 4, tags: ['aggro'] },
  art: {
    subject:
      'Chronometer: a brass precision chronometer with many dials and a ticking golden escapement, steampunk clockwork era style'
  }
})
