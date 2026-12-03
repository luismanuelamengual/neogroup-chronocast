import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, buffSelf, tribeAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'victorious-minotaur',
  type: 'ally',
  name: 'Victorious Minotaur',
  text: 'After it takes damage: your other Colossi gain +1 attack.',
  flavor: 'It found the way out of the labyrinth. Then went back in.',
  faction: 'bronze',
  restriction: { factions: ['bronze'], sides: ['eclipse'] },
  rarity: 'uncommon',
  resist: ['earth'],
  weak: ['acid'],
  price: 140,
  cost: 4,
  tribe: 'colossus',
  keywords: ['guardian', 'retaliate'],
  attack: 1,
  health: 2,
  onDamaged(ctx) {
    for (const unit of tribeAllies(ctx, ctx.owner, 'colossus', true)) {
      buff(ctx, unit, 1, 0)
    }
  },
  ability: {
    name: "Bull's Fury",
    text: 'It gains +1 attack and +2 health.',
    cost: 2,
    activate(ctx) {
      buffSelf(ctx, 1, 2)
    },
    ai: { tags: ['buff'] }
  },
  ai: { value: 2 },
  art: {
    subject:
      'Victorious Minotaur: a minotaur with a jet black hide and broken chains on its limbs, standing proud on a rock, ivory accents, ancient bronze-age empire style'
  }
})
