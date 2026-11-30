import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { freezeAlly, randomAlly, wearWeapon } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'timeless-icicle',
  type: 'ally',
  name: 'Timeless Icicle',
  text: 'When it enters: the enemy weapon loses 1 durability. When it dies: freeze a random enemy ally.',
  faction: 'neutral',
  restriction: {},
  rarity: 'epic',
  element: 'ice',
  resist: ['ice'],
  weak: ['fire'],
  price: 1400,
  cost: 7,
  tribe: 'elemental',
  keywords: ['quick'],
  attack: 9,
  health: 12,
  onEnter(ctx) {
    wearWeapon(ctx, ctx.opponent, 1)
  },
  onDeath(ctx) {
    const unit = randomAlly(ctx, ctx.opponent)

    if (unit) {
      freezeAlly(ctx, unit)
    }
  },
  ai: { value: 8, tags: ['antiGear'] },
  art: {
    subject:
      'Timeless Icicle: an elemental icicle with a towering pillar shape made of pale turquoise rift light, sniffing the air, time rift wanderer style'
  }
})
