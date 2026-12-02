import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { summonCard } from '@/app/(protected)/(engine)/effects'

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
  cost: 2,
  tribe: 'saurian',
  attack: 2,
  health: 7,
  onEnter(ctx) {
    summonCard(ctx, ctx.owner, 'raptor-hatchling')
  },
  ai: { value: 3, tags: ['summon'] },
  art: {
    subject:
      'Wild Tyrant: a tyrant with a slate-blue hide with white bands and a scarred snout, circling warily, violet accents, hunter style'
  }
})
