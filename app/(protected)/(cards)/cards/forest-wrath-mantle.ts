import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { draw } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'forest-wrath-mantle',
  type: 'armor',
  subtype: 'leather',
  name: 'Forest Wrath Mantle',
  text: 'When an ally of yours dies: draw a card.',
  flavor: 'The forest grieves, and remembers.',
  faction: 'primal',
  restriction: { sides: ['eclipse'] },
  rarity: 'legendary',
  price: 1360,
  cost: 3,
  armor: 2,
  durability: 7,
  onOwnAllyDeath(ctx) {
    draw(ctx, ctx.owner, 1)
  },
  ai: { value: 4, tags: ['draw'] },
  art: {
    subject:
      'Forest Wrath Mantle: a mantle of dark leather and living leaves with a wolf skull clasp, hanging on a branch, centered, forest green accents, prehistoric jungle era style'
  }
})
