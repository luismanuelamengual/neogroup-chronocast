import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, isPrey, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'young-tyrant',
  type: 'ally',
  name: 'Young Tyrant',
  text: 'When it attacks a Prey: it gains +1 attack.',
  flavor: 'A king in the making, a tyrant already.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['eclipse'] },
  rarity: 'common',
  weak: ['ice'],
  price: 40,
  cost: 3,
  tribe: 'saurian',
  attack: 1,
  health: 2,
  onAttack(ctx, target) {
    const unit = unitAt(ctx, target)

    if (unit && isPrey(ctx, unit)) {
      buffSelf(ctx, 1, 0)
    }
  },
  ability: {
    name: 'Grow',
    text: 'It gains +1 attack and +1 health.',
    cost: 1,
    activate(ctx) {
      buffSelf(ctx, 1, 1)
    },
    ai: { tags: ['buff'] }
  },
  ai: { value: 1, tags: ['aggro'] },
  art: {
    subject:
      'Young Tyrant: a tyrant with a sandy gold hide with brown speckles and glowing amber eyes, leaping forward, scarlet accents, prehistoric jungle era style'
  }
})
