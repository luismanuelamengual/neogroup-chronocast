import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, damageEnemyHero, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'lonely-howl',
  type: 'artifact',
  name: 'Lonely Howl',
  text: 'At the start of each phase, if you have no allies: deal 3 damage to the enemy hero. (6 uses)',
  flavor: 'Alone, but never quiet.',
  faction: 'primal',
  restriction: { sides: ['eclipse'] },
  rarity: 'epic',
  price: 1100,
  cost: 3,
  charges: 6,
  onPhaseStart(ctx) {
    if (alliesOf(ctx, ctx.owner).length === 0) {
      damageEnemyHero(ctx, 3)
      spendCharge(ctx)
    }
  },
  ai: { value: 2, tags: ['aggro'] },
  art: {
    subject:
      'Lonely Howl: a carved bone wolf totem on a lonely hilltop under the moon, faint mist, close-up filling the frame, silver accents, prehistoric jungle era style'
  }
})
