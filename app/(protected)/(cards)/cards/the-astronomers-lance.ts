import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'the-astronomers-lance',
  type: 'ability',
  subtype: 'spell',
  name: "The Astronomer's Lance",
  text: 'Deal 10 arcane damage to an enemy slot and 2 shadow damage to your hero.',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['eclipse'] },
  rarity: 'epic',
  element: 'arcane',
  price: 1200,
  cost: 4,
  keywords: ['unique'],
  targets: ['enemySlot'],
  onPlay(ctx) {
    damage(ctx, ctx.targets[0], 10)
    damage(ctx, { player: ctx.owner, slot: 'hero' }, 2, 'shadow')
  },
  ai: { value: 5 },
  art: {
    subject:
      "The Astronomer's Lance: a long lance of pure energy piercing the air, circled by glowing violet runes, in a snowy pass, centered and seen from slightly below, rose pink accents, medieval magic order style"
  }
})
