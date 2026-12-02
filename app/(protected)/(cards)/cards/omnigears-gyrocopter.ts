import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'omnigears-gyrocopter',
  type: 'ally',
  name: "Omnigear's Gyrocopter",
  text: 'When it enters: your other Skyships gain +2 attack and +2 health.',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'], sides: ['eclipse'] },
  rarity: 'rare',
  weak: ['wind'],
  price: 540,
  cost: 6,
  tribe: 'skyship',
  keywords: ['flying', 'shield', 'unique'],
  attack: 7,
  health: 8,
  onEnter(ctx) {
    buffTribe(ctx, ctx.owner, 'skyship', 2, 2, true)
  },
  ai: { value: 7, tags: ['buff', 'tribe'] },
  art: {
    subject:
      "Omnigear's Gyrocopter: a gyrocopter built of matte olive with yellow eyes, with a spinning propeller, hovering above the ground, steampunk steam era style"
  }
})
