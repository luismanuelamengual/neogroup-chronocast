import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, heal, isPrey, self, slotOf, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'tar-soaked-sabertooth',
  type: 'ally',
  name: 'Tar-Soaked Sabertooth',
  text: 'When it attacks a Prey: it heals 4.',
  flavor: 'Climbed out of the tar pits, angrier than ever.',
  faction: 'primal',
  restriction: { factions: ['primal'] },
  rarity: 'uncommon',
  element: 'acid',
  price: 160,
  cost: 4,
  tribe: 'beast',
  keywords: ['guardian', 'retaliate'],
  attack: 2,
  health: 5,
  onAttack(ctx, target) {
    const unit = unitAt(ctx, target)
    const me = self(ctx)
    const ref = me ? slotOf(ctx, me) : null

    if (ref && unit && isPrey(ctx, unit)) {
      heal(ctx, ref, 4)
    }
  },
  ability: {
    name: 'Grow',
    text: 'It gains +2 attack and +2 health.',
    cost: 4,
    activate(ctx) {
      buffSelf(ctx, 2, 2)
    },
    ai: { tags: ['buff'] }
  },
  ai: { value: 3, tags: ['heal'] },
  art: {
    subject:
      'Tar-Soaked Sabertooth: a sabertooth with sandy fur with dark mane and a hump of fat, sniffing the air, ivory accents, prehistoric jungle era style'
  }
})
