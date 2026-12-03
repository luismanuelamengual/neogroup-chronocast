import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { poison, poisonAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'whisper-of-the-pit',
  type: 'ally',
  name: 'Whisper of the Pit',
  text: 'When it dies: poison every enemy ally (1). Its ability is paid with energy (⚡).',
  faction: 'void',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  price: 60,
  cost: 3,
  tribe: 'horror',
  attack: 2,
  health: 3,
  onDeath(ctx) {
    poisonAllAllies(ctx, ctx.opponent, 1)
  },
  ability: {
    name: 'Whisper',
    text: 'Poison the enemy hero (2).',
    cost: 1,
    resource: 'energy',
    activate(ctx) {
      poison(ctx, { player: ctx.opponent, slot: 'hero' }, 2)
    },
    ai: { tags: [] }
  },
  ai: { value: 3 },
  art: {
    subject:
      'Whisper of the Pit: a wispy shadow creature with many mouths seeping out of a black pit, full body, acid green accents, dark end-of-time void style'
  }
})
