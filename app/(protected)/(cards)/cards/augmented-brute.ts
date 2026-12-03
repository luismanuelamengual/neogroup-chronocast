import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffThisPhase, isEnhanced, self, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'augmented-brute',
  type: 'ally',
  name: 'Augmented Brute',
  text: 'Its attacks deal 3 more damage while it is Enhanced.',
  faction: 'neon',
  restriction: { factions: ['neon'] },
  rarity: 'common',
  price: 60,
  cost: 4,
  tribe: 'cyborg',
  attack: 3,
  health: 6,
  attackBonus(ctx, attacker) {
    const unit = self(ctx)

    return unit && isEnhanced(unit) && unitAt(ctx, attacker)?.uid === unit.uid ? 3 : 0
  },
  ability: {
    name: 'Overdrive',
    text: 'It gains +3 attack this phase. It can still attack this phase.',
    cost: 2,
    keepsAttack: true,
    activate(ctx) {
      const unit = self(ctx)

      if (unit) {
        buffThisPhase(ctx, unit, 3)
      }
    },
    ai: { tags: ['buff'] }
  },
  ai: { value: 4, tags: ['aggro'] },
  art: {
    subject:
      'Augmented Brute: a hulking cyborg bouncer with hydraulic arms and neon tattoos, full body, magenta accents, neon cyberpunk future style'
  }
})
