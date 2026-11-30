import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies, healHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'morning-star-pilgrim',
  type: 'ally',
  name: 'Morning Star Pilgrim',
  text: 'When it dies: your allies gain +1 health and your hero heals 3.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'uncommon',
  price: 150,
  cost: 3,
  tribe: 'drifter',
  attack: 4,
  health: 6,
  onDeath(ctx) {
    buffAllies(ctx, ctx.owner, 0, 1)
    healHero(ctx, 3)
  },
  ai: { value: 3, tags: ['buff'] },
  art: {
    subject:
      'Morning Star Pilgrim: a weary pilgrim with a star-shaped lantern on a long staff walking a dawn road, mystic healer style'
  }
})
