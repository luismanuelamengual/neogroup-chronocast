import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, buffAllies, spendCharge } from '@/app/(protected)/(engine)/effects'

/** The formation it needs. */
const MIN_ALLIES = 3

export default defineCard({
  id: 'solar-idol',
  type: 'artifact',
  name: 'Solar Idol',
  text: 'At the start of each phase: if you have 3 or more allies, they gain +1 health. (3 uses)',
  flavor: 'It drinks the sun and gives back courage.',
  faction: 'bronze',
  restriction: { factions: ['bronze', 'primal'] },
  rarity: 'common',
  price: 50,
  cost: 2,
  charges: 3,
  onPhaseStart(ctx) {
    if (alliesOf(ctx, ctx.owner).length >= MIN_ALLIES) {
      buffAllies(ctx, ctx.owner, 0, 1)
      spendCharge(ctx)
    }
  },
  ai: { value: 2, tags: ['buff'] },
  art: {
    subject:
      'Solar Idol: an ancient idol made of blue steel with silver runes, standing in a misty clearing, bursting toward the viewer, magenta accents, ancient bronze-age empire style'
  }
})
