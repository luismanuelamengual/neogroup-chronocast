import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, damage, isTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'moonlit-battlemage',
  type: 'ally',
  name: 'Moonlit Battlemage',
  text: 'When another Magus of yours enters: it gains +1 attack.',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['dawn'] },
  rarity: 'common',
  resist: ['arcane'],
  price: 40,
  cost: 2,
  tribe: 'magus',
  attack: 1,
  health: 1,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'magus')) {
      buffSelf(ctx, 1, 0)
    }
  },
  ability: {
    name: 'Spark',
    text: 'Deal 2 arcane damage to an enemy slot.',
    cost: 4,
    targets: ['enemySlot'],
    activate(ctx) {
      damage(ctx, ctx.targets[0], 2, 'arcane')
    },
    ai: { tags: [] }
  },
  ai: { value: 1, tags: ['aggro', 'tribe'] },
  art: {
    subject:
      'Moonlit Battlemage: a plump elderly half-orc man with light brown skin, silver hair in a messy bun and a scar across one eye, wearing a deep hood, dressed in layered emerald robes with a book chained to the belt, gripping a well-worn weapon, crouched low, with grim determination, tangerine accents, medieval magic order style'
  }
})
