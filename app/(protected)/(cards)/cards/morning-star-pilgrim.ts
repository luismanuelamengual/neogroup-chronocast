import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies, healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'morning-star-pilgrim',
  type: 'ally',
  name: 'Morning Star Pilgrim',
  text: 'When it dies: your allies heal 3 and gain +1 health.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'common',
  price: 50,
  cost: 4,
  tribe: 'drifter',
  attack: 3,
  health: 5,
  onDeath(ctx) {
    healAllAllies(ctx, ctx.owner, 3)
    buffAllies(ctx, ctx.owner, 0, 1)
  },
  ai: { value: 3, tags: ['buff'] },
  art: {
    subject:
      'Morning Star Pilgrim: a weary pilgrim with a star-shaped lantern on a long staff walking a dawn road, mystic healer style'
  }
})
