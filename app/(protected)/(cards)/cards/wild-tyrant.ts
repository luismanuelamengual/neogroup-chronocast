import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, summonCard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'wild-tyrant',
  type: 'ally',
  name: 'Wild Tyrant',
  text: 'When it enters: summon a Raptor Hatchling.',
  flavor: 'The jungle trembles when it wakes.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  weak: ['ice'],
  price: 60,
  cost: 3,
  tribe: 'saurian',
  attack: 1,
  health: 4,
  onEnter(ctx) {
    summonCard(ctx, ctx.owner, 'raptor-hatchling')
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
  ai: { value: 3, tags: ['summon'] },
  art: {
    subject:
      'Wild Tyrant: a tyrant with a slate-blue hide with white bands and a scarred snout, circling warily, violet accents, hunter style'
  }
})
