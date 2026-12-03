import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, summonCard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'thundering-raptor',
  type: 'ally',
  name: 'Thundering Raptor',
  text: 'When it dies: summon a Raptor Hatchling.',
  flavor: 'Its footsteps sound like a storm.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['eclipse'] },
  rarity: 'common',
  weak: ['ice'],
  price: 60,
  cost: 3,
  tribe: 'saurian',
  attack: 2,
  health: 2,
  onDeath(ctx) {
    summonCard(ctx, ctx.owner, 'raptor-hatchling')
  },
  ability: {
    name: 'Grow',
    text: 'It gains +1 attack and +2 health.',
    cost: 2,
    activate(ctx) {
      buffSelf(ctx, 1, 2)
    },
    ai: { tags: ['buff'] }
  },
  ai: { value: 3, tags: ['summon'] },
  art: {
    subject:
      'Thundering Raptor: a raptor with an olive hide with a crimson crest and a scarred snout, baring its teeth, lime green accents, prehistoric jungle era style'
  }
})
