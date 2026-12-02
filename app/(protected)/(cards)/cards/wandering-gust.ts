import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies, stunRandomAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'wandering-gust',
  type: 'ally',
  name: 'Wandering Gust',
  text: 'When it enters: stun a random enemy ally. When it dies: your allies heal 3.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'rare',
  element: 'wind',
  resist: ['wind'],
  weak: ['ice'],
  price: 420,
  cost: 4,
  tribe: 'elemental',
  keywords: ['ranged', 'unique'],
  attack: 3,
  health: 11,
  onEnter(ctx) {
    stunRandomAlly(ctx, ctx.opponent)
  },
  onDeath(ctx) {
    healAllAllies(ctx, ctx.owner, 3)
  },
  ai: { value: 5, tags: ['control'] },
  art: {
    subject:
      'Wandering Gust: an elemental gust with a crouching wolf shape made of mossy green and grey stone, prowling low, time rift wanderer style'
  }
})
