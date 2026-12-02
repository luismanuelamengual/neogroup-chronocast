import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'midnight-mech',
  type: 'ally',
  name: 'Midnight Mech',
  text: 'When it enters: put the first Cyborg of your deck on top of it.',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['eclipse'] },
  rarity: 'common',
  element: 'shadow',
  weak: ['lightning'],
  price: 60,
  cost: 2,
  tribe: 'cyborg',
  attack: 2,
  health: 4,
  onEnter(ctx) {
    seekTribe(ctx, ctx.owner, 'cyborg', 'top')
  },
  ai: { value: 3, tags: ['tribe'] },
  art: {
    subject:
      'Midnight Mech: a mech built of carbon black with violet circuits, with antenna arrays, marching forward, neon cyberpunk future style'
  }
})
