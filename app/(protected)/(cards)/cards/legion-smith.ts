import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { repairGear } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'legion-smith',
  type: 'ally',
  name: 'Legion Smith',
  text: 'When it enters: your weapon and armor gain +1 durability each.',
  faction: 'bronze',
  restriction: { sides: ['dawn'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  tribe: 'legionnaire',
  attack: 1,
  health: 2,
  onEnter(ctx) {
    repairGear(ctx, ctx.owner, 1)
  },
  ability: {
    name: 'Forge',
    text: 'Your weapon and armor gain +1 durability each.',
    cost: 3,
    activate(ctx) {
      repairGear(ctx, ctx.owner, 1)
    },
    ai: { tags: ['repair'] }
  },
  ai: { value: 2 },
  art: {
    subject:
      'Legion Smith: a burly legionary blacksmith with a leather apron hammering a bronze helmet on an anvil, sparks flying, field camp forge, full body, crimson accents, ancient bronze-age empire style'
  }
})
