import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageEnemyHero, freeze } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'frost-of-the-hawk',
  type: 'ability',
  subtype: 'spell',
  name: 'Frost of the Hawk',
  text: 'Freeze an enemy ally and deal 3 ice damage to the enemy hero.',
  faction: 'arcane',
  restriction: { factions: ['arcane', 'primal'] },
  rarity: 'uncommon',
  element: 'ice',
  price: 160,
  cost: 2,
  targets: ['enemyAlly'],
  onPlay(ctx) {
    freeze(ctx, ctx.targets[0])
    damageEnemyHero(ctx, 3)
  },
  ai: { value: 3, tags: ['aggro', 'removal'] },
  art: {
    subject:
      'Frost of the Hawk: a spiral of razor-sharp frost shards, covered in frost and ice crystals, in a dark forest clearing, centered and seen from slightly below, emerald accents, hunter style'
  }
})
