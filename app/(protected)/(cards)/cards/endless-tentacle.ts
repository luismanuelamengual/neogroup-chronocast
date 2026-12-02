import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageEnemyHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'endless-tentacle',
  type: 'ally',
  name: 'Endless Tentacle',
  text: 'When it dies: deal 5 shadow damage to the enemy hero.',
  faction: 'void',
  restriction: { sides: ['eclipse'] },
  rarity: 'rare',
  element: 'shadow',
  resist: ['shadow'],
  weak: ['sonic'],
  price: 600,
  cost: 6,
  tribe: 'horror',
  attack: 11,
  health: 12,
  onDeath(ctx) {
    damageEnemyHero(ctx, 5)
  },
  ai: { value: 8, tags: ['aggro'] },
  art: {
    subject:
      'Endless Tentacle: a tentacle with starry void-black skin and a hollow glowing core, standing proud on a rock, lime green accents, dark end-of-time void style'
  }
})
