import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, buffThisPhase, isPrey, self, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'stegosaur-of-the-first-fire',
  type: 'ally',
  name: 'Stegosaur of the First Fire',
  text: 'When it attacks a Prey: it gains +2 attack and +2 health.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['eclipse'] },
  rarity: 'epic',
  element: 'fire',
  weak: ['ice'],
  price: 1280,
  cost: 5,
  tribe: 'saurian',
  keywords: ['charge'],
  attack: 3,
  health: 6,
  onAttack(ctx, target) {
    const unit = unitAt(ctx, target)

    if (unit && isPrey(ctx, unit)) {
      buffSelf(ctx, 2, 2)
    }
  },
  ability: {
    name: 'Fire Charge',
    text: 'It gains +4 attack this phase. It can still attack this phase.',
    cost: 3,
    keepsAttack: true,
    activate(ctx) {
      const unit = self(ctx)

      if (unit) {
        buffThisPhase(ctx, unit, 4)
      }
    },
    ai: { tags: ['buff'] }
  },
  ai: { value: 5, tags: ['buff'] },
  art: {
    subject:
      'Stegosaur of the First Fire: a stegosaur with an ash grey hide with frosty blue tips and tar-stained legs, charging head-on, tangerine accents, prehistoric jungle era style'
  }
})
