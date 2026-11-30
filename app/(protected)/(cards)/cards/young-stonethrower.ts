import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, damageEnemyHero, isTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'young-stonethrower',
  type: 'ally',
  name: 'Young Stonethrower',
  text: 'When another Caveborn of yours enters: it gains +1 attack and +1 health. When it attacks: deal 2 earth damage to the enemy hero.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['eclipse'] },
  rarity: 'legendary',
  resist: ['ice'],
  price: 2160,
  cost: 3,
  tribe: 'caveborn',
  keywords: ['guardian', 'unique'],
  attack: 3,
  health: 12,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'caveborn')) {
      buff(ctx, ally, 1, 1)
    }
  },
  onAttack(ctx) {
    damageEnemyHero(ctx, 2, 'earth')
  },
  ai: { value: 5, tags: ['aggro', 'tribe'] },
  art: {
    subject:
      'Young Stonethrower: a barrel-chested adult neanderthal woman with golden skin, jet black hair in a wild mane and a bandaged forehead, dressed in ochre body paint and a reed skirt, winding up a sling, with a mischievous wink, rose pink accents, prehistoric jungle era style'
  }
})
