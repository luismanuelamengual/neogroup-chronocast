import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { artifactCount, damage } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'adas-strike',
  type: 'ability',
  subtype: 'gadget',
  name: "Ada's Strike",
  text: 'Deal 3 damage to an enemy slot for each artifact of yours.',
  flavor: 'Measured twice, struck once.',
  faction: 'clockwork',
  restriction: { heroes: ['ada-copperwick'] },
  rarity: 'uncommon',
  price: 180,
  cost: 3,
  keywords: ['unique'],
  targets: ['enemySlot'],
  onPlay(ctx) {
    damage(ctx, ctx.targets[0], 3 * artifactCount(ctx))
  },
  ai: { value: 5 },
  art: {
    subject:
      "Ada's Strike: a single devastating impact crater with shockwaves, against a starry sky, framed by drifting embers, amber accents, steampunk steam era style"
  }
})
