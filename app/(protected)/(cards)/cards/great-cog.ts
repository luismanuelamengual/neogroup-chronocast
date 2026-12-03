import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { artifactCount, rechargeRandom } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'great-cog',
  type: 'artifact',
  name: 'Great Cog',
  text: 'While you have 3 or more artifacts: the attacks of your allies deal 1 more damage.',
  faction: 'clockwork',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  attackBonus(ctx, attacker) {
    return attacker.slot !== 'hero' && artifactCount(ctx) >= 3 ? 1 : 0
  },
  ability: {
    name: 'Turn',
    text: 'A random artifact of yours with uses gains 1 use.',
    cost: 2,
    activate(ctx) {
      rechargeRandom(ctx, 1)
    },
    ai: { tags: ['recharge'] }
  },
  ai: { value: 2 },
  art: {
    subject:
      'Great Cog: a colossal brass cogwheel slowly turning in the heart of a clock tower, smaller gears meshing around it, shafts of light, copper and yellow accents, steampunk steam era style'
  }
})
