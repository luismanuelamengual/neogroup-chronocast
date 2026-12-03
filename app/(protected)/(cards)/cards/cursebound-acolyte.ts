import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { draw, seekSubtype } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'cursebound-acolyte',
  type: 'ally',
  name: 'Cursebound Acolyte',
  text: 'When it enters: put the first curse of your deck on top of it.',
  faction: 'void',
  restriction: { sides: ['dawn'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  tribe: 'cultist',
  attack: 2,
  health: 3,
  onEnter(ctx) {
    seekSubtype(ctx, ctx.owner, 'curse', 'top')
  },
  ability: {
    name: 'Dark Pact',
    text: 'Your hero takes 3 shadow damage. Draw a card.',
    cost: 3,
    heroCost: 3,
    activate(ctx) {
      draw(ctx, ctx.owner, 1)
    },
    ai: { tags: ['draw'] }
  },
  ai: { value: 3 },
  art: {
    subject:
      'Cursebound Acolyte: a young cultist wrapped in chains covered in glowing hex runes, full body, violet accents, dark end-of-time void style'
  }
})
