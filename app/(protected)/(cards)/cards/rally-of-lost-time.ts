import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, buffThisPhaseAt, isTribe, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'rally-of-lost-time',
  type: 'ability',
  subtype: 'tactic',
  name: 'Rally of Lost Time',
  text: 'An ally of yours gains +2 attack this phase; a Legionnaire also gains +2 health. Instant.',
  flavor: 'Soldiers from every era answer the call.',
  faction: 'bronze',
  restriction: { factions: ['bronze'] },
  rarity: 'uncommon',
  price: 120,
  cost: 1,
  speed: 'instant',
  targets: ['friendlyAlly'],
  onPlay(ctx) {
    const unit = unitAt(ctx, ctx.targets[0])

    buffThisPhaseAt(ctx, ctx.targets[0], 2)

    if (unit && isTribe(unit, 'legionnaire')) {
      buff(ctx, unit, 0, 2)
    }
  },
  ai: { value: 1, tags: ['buff'] },
  art: {
    subject:
      'Rally of Lost Time: a tattered war banner planted in the ground, glowing with rallying light, above a calm lake at dusk, seen from above, rose pink accents, ancient bronze-age empire style'
  }
})
