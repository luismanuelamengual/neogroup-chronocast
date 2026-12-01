import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { disarmAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'keen-eyed-secret',
  type: 'ability',
  subtype: 'program',
  name: 'Keen-Eyed Secret',
  text: "An enemy ally can't attack this phase. Fast.",
  flavor: 'The best hunters say nothing.',
  faction: 'neon',
  restriction: { factions: ['neon'] },
  rarity: 'common',
  price: 40,
  cost: 2,
  speed: 'fast',
  targets: ['enemyAlly'],
  onPlay(ctx) {
    disarmAt(ctx, ctx.targets[0], 0)
  },
  ai: { value: 2, tags: ['control'] },
  art: {
    subject:
      'Keen-Eyed Secret: a sealed envelope with a glowing wax seal, half hidden in shadow, in a dark forest clearing, seen from above, rose pink accents, hunter style'
  }
})
