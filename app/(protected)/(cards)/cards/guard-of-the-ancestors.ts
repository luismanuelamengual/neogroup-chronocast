import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { draw, healAllAllies, repairArmor } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'guard-of-the-ancestors',
  type: 'ability',
  subtype: 'gadget',
  name: 'Guard of the Ancestors',
  text: 'Your armor gains +4 durability, your allies heal 4 and draw a card.',
  flavor: 'The dead stand guard for the living.',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'], sides: ['dawn'] },
  rarity: 'epic',
  price: 1100,
  cost: 4,
  onPlay(ctx) {
    repairArmor(ctx, ctx.owner, 4)
    healAllAllies(ctx, ctx.owner, 4)
    draw(ctx, ctx.owner, 1)
  },
  ai: { value: 5, tags: ['repair', 'defense'] },
  art: {
    subject:
      'Guard of the Ancestors: a towering tower shield standing alone, against a starry sky, swirling around the center, lime green accents, mystic healer style'
  }
})
