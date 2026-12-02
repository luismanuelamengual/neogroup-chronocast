import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seek } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'sky-tinker',
  type: 'ally',
  name: 'Sky Tinker',
  text: 'When it enters: put the first artifact of your deck that costs 2 or less on top of it.',
  faction: 'clockwork',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  tribe: 'skyship',
  keywords: ['flying'],
  attack: 2,
  health: 3,
  onEnter(ctx) {
    seek(ctx, ctx.owner, (card) => card.type === 'artifact' && card.cost <= 2, 'top')
  },
  ai: { value: 3 },
  art: {
    subject:
      'Sky Tinker: a small one-man balloon craft with a goggled tinkerer fixing it mid-flight, full body, steampunk clockwork era style'
  }
})
