import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, rechargeRandom } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'copper-gyrocopter',
  type: 'ally',
  name: 'Copper Gyrocopter',
  text: 'When it enters: a random artifact of yours with uses gains 2 uses.',
  flavor: 'Mostly flies. Occasionally lands on purpose.',
  faction: 'clockwork',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  weak: ['wind'],
  price: 50,
  cost: 3,
  tribe: 'skyship',
  keywords: ['guardian'],
  attack: 1,
  health: 1,
  onEnter(ctx) {
    rechargeRandom(ctx, 2)
  },
  ability: {
    name: 'Rotor',
    text: 'Deal 2 damage to an enemy slot.',
    cost: 1,
    targets: ['enemySlot'],
    activate(ctx) {
      damage(ctx, ctx.targets[0], 2)
    },
    ai: { tags: [] }
  },
  ai: { value: 2 },
  art: {
    subject:
      'Copper Gyrocopter: a gyrocopter built of gold filigree with blue dials, with a spinning propeller, turning its lens toward the viewer, steampunk steam era style'
  }
})
