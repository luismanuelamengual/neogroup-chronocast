import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { returnAt, stunRandomAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'hex-of-runes',
  type: 'ability',
  subtype: 'spell',
  name: 'Hex of Runes',
  text: "Return an enemy ally to its owner's hand and stun a random enemy ally. Fast.",
  faction: 'arcane',
  restriction: { factions: ['arcane', 'void'] },
  rarity: 'rare',
  price: 540,
  cost: 3,
  speed: 'fast',
  targets: ['enemyAlly'],
  onPlay(ctx) {
    returnAt(ctx, ctx.targets[0])
    stunRandomAlly(ctx, ctx.opponent)
  },
  ai: { value: 6, tags: ['removal'] },
  art: {
    subject:
      'Hex of Runes: a glowing hex sigil burning in the air, in a dark forest clearing, bursting toward the viewer, indigo accents, medieval magic order style'
  }
})
