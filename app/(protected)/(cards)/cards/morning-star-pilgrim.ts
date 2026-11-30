import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies, draw } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'morning-star-pilgrim',
  type: 'ally',
  name: 'Morning Star Pilgrim',
  text: 'When it dies: draw a card and your allies gain +1 health.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'uncommon',
  price: 150,
  cost: 3,
  tribe: 'drifter',
  attack: 4,
  health: 6,
  onDeath(ctx) {
    draw(ctx, ctx.owner, 1)
    buffAllies(ctx, ctx.owner, 0, 1)
  },
  ai: { value: 3, tags: ['draw', 'buff'] },
  art: {
    subject:
      'Morning Star Pilgrim: a weary pilgrim with a star-shaped lantern on a long staff walking a dawn road, mystic healer style'
  }
})
