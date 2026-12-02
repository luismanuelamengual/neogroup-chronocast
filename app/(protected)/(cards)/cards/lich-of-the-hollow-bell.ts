import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { reviveFromDiscard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'lich-of-the-hollow-bell',
  type: 'ally',
  name: 'Lich of the Hollow Bell',
  text: 'When it enters: a random ally of your discard pile returns to play. When it dies: a random ally of your discard pile returns to play.',
  flavor: 'When the bell tolls, the dead answer.',
  faction: 'void',
  restriction: { factions: ['void'], sides: ['eclipse'] },
  rarity: 'legendary',
  price: 2400,
  cost: 7,
  tribe: 'undead',
  attack: 8,
  health: 16,
  onEnter(ctx) {
    reviveFromDiscard(ctx, ctx.owner)
  },
  onDeath(ctx) {
    reviveFromDiscard(ctx, ctx.owner)
  },
  ai: { value: 7, tags: ['revive'] },
  art: {
    subject:
      'Lich of the Hollow Bell: a skeletal lich in tattered black vestments ringing a cracked bronze bell, green souls rising from the ground around it, dark end-of-time void style'
  }
})
