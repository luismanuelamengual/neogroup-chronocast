import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffThisPhase, self, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'shadow-stalker',
  type: 'ally',
  name: 'Shadow Stalker',
  text: 'Its attacks against the enemy hero deal 3 more damage.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'epic',
  price: 1030,
  cost: 5,
  tribe: 'beast',
  keywords: ['stealth'],
  attack: 5,
  health: 4,
  attackBonus(ctx, attacker, target) {
    return unitAt(ctx, attacker)?.uid === ctx.self.uid && target.slot === 'hero' ? 3 : 0
  },
  ability: {
    name: 'Pounce',
    text: 'It gains +3 attack this phase. It can still attack this phase.',
    cost: 3,
    keepsAttack: true,
    activate(ctx) {
      const unit = self(ctx)

      if (unit) {
        buffThisPhase(ctx, unit, 3)
      }
    },
    ai: { tags: ['buff'] }
  },
  ai: { value: 3 },
  art: {
    subject:
      'Shadow Stalker: a black panther made of living shadow leaping toward a hero on a throne, its eyes two violet sparks, dark ritual mood'
  }
})
