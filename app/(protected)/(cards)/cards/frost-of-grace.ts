import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { freeze, healHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'frost-of-grace',
  type: 'ability',
  subtype: 'spell',
  name: 'Frost of Grace',
  text: 'Freeze an enemy ally. Your hero heals 3.',
  flavor: 'A gentle cold that stops the fever of war.',
  faction: 'arcane',
  restriction: { factions: ['arcane'] },
  rarity: 'uncommon',
  price: 120,
  cost: 3,
  targets: ['enemyAlly'],
  onPlay(ctx) {
    freeze(ctx, ctx.targets[0])
    healHero(ctx, 3)
  },
  ai: { value: 2, tags: ['removal'] },
  art: {
    subject:
      'Frost of Grace: a spiral of razor-sharp frost shards, over a stormy battlefield, seen from above, emerald accents, mystic healer style'
  }
})
