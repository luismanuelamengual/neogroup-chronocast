import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seek } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'recruit-of-the-warlord',
  type: 'ally',
  name: 'Recruit of the Warlord',
  text: 'When it enters: put the first weapon of your deck on top of it.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  price: 50,
  cost: 2,
  tribe: 'legionnaire',
  keywords: ['charge'],
  attack: 3,
  health: 3,
  onEnter(ctx) {
    seek(ctx, ctx.owner, (card) => card.type === 'weapon', 'top')
  },
  ai: { value: 2 },
  art: {
    subject:
      'Recruit of the Warlord: a plump elderly man with freckled fair skin, charcoal grey hair in a single long braid, a full beard and a burn scar on the jaw, wearing a crested helmet, dressed in segmented lorica armor with a crested helmet, gripping a spear nervously, with a mischievous wink, ivory accents, warrior style'
  }
})
