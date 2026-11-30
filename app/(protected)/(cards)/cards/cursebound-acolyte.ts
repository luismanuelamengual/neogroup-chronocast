import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekSubtype } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'cursebound-acolyte',
  type: 'ally',
  name: 'Cursebound Acolyte',
  text: 'When it enters: put the first curse of your deck on top of it.',
  faction: 'void',
  restriction: { factions: ['void'] },
  rarity: 'uncommon',
  price: 160,
  cost: 3,
  tribe: 'cultist',
  attack: 3,
  health: 7,
  onEnter(ctx) {
    seekSubtype(ctx, ctx.owner, 'curse', 'top')
  },
  ai: { value: 3 },
  art: {
    subject:
      'Cursebound Acolyte: a young cultist wrapped in chains covered in glowing hex runes, full body, violet accents, dark end-of-time void style'
  }
})
