import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'enchanted-wyvern',
  type: 'ally',
  name: 'Enchanted Wyvern',
  text: 'When it enters: put the first Drake of your deck on top of it.',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['eclipse'] },
  rarity: 'common',
  resist: ['fire'],
  weak: ['ice'],
  price: 60,
  cost: 3,
  tribe: 'drake',
  keywords: ['flying'],
  attack: 4,
  health: 8,
  onEnter(ctx) {
    seekTribe(ctx, ctx.owner, 'drake', 'top')
  },
  ai: { value: 5 },
  art: {
    subject:
      'Enchanted Wyvern: a wyvern with bronze scales and membranous wings spread wide, mid-stride, crimson accents, medieval magic order style'
  }
})
