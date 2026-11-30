import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { freezeAlly, gainChronos, randomAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'hourglass-of-ice',
  type: 'ability',
  subtype: 'gadget',
  name: 'Hourglass of Ice',
  text: 'You gain 2 Chronos this phase and freeze a random enemy ally. Instant.',
  flavor: 'Time freezes, one grain at a time.',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  price: 50,
  cost: 2,
  speed: 'instant',
  onPlay(ctx) {
    const unit = randomAlly(ctx, ctx.opponent)

    gainChronos(ctx, ctx.owner, 2)

    if (unit) {
      freezeAlly(ctx, unit)
    }
  },
  ai: { value: 2, tags: ['ramp'] },
  art: {
    subject:
      'Hourglass of Ice: a giant ornate hourglass with glowing falling sand, in a ruined temple, dramatic backlight, gold accents, mage style'
  }
})
