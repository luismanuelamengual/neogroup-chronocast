import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { recharge, rechargeRandom } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'chief-mechanic',
  type: 'ally',
  name: 'Chief Mechanic',
  text: 'When it enters: your artifacts with uses gain 1 use.',
  faction: 'clockwork',
  restriction: { sides: ['dawn'] },
  rarity: 'common',
  price: 50,
  cost: 2,
  tribe: 'inventor',
  attack: 1,
  health: 2,
  onEnter(ctx) {
    recharge(ctx, 'all', 1)
  },
  ability: {
    name: 'Tune Up',
    text: 'A random artifact of yours with uses gains 1 use.',
    cost: 2,
    activate(ctx) {
      rechargeRandom(ctx, 1)
    },
    ai: { tags: ['recharge'] }
  },
  ai: { value: 3, tags: ['recharge'] },
  art: {
    subject:
      'Chief Mechanic: a stout goggled mechanic with a mechanical arm tightening bolts on a hissing brass machine, workshop full of gears, full body, copper and yellow accents, steampunk steam era style'
  }
})
