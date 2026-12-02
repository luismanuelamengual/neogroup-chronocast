import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, neighbors, summonCard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'lamplighter-of-the-crossroads',
  type: 'ally',
  name: 'Lamplighter of the Crossroads',
  text: 'When it dies: summon a Rift Spark. When it enters: the allies next to it gain +2 health.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'uncommon',
  price: 140,
  cost: 3,
  keywords: ['guardian'],
  attack: 1,
  health: 3,
  onDeath(ctx) {
    summonCard(ctx, ctx.owner, 'rift-spark')
  },
  onEnter(ctx) {
    for (const unit of neighbors(ctx)) {
      buff(ctx, unit, 0, 2)
    }
  },
  ai: { value: 3, tags: ['defense', 'summon'] },
  art: {
    subject:
      'Lamplighter of the Crossroads: a petite middle-aged lizardfolk man with olive scales, mutton chops and a crooked broken nose, wearing a feathered cap, dressed in a sailor uniform with bronze greaves, raising a lantern on a long pole, with a mischievous wink, turquoise accents, time rift wanderer style'
  }
})
