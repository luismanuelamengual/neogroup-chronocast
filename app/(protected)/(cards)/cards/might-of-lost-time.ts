import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, buffThisPhase } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'might-of-lost-time',
  type: 'ability',
  subtype: 'tactic',
  name: 'Might of Lost Time',
  text: 'Your allies gain +3 attack this phase. Instant.',
  flavor: 'Power borrowed from forgotten heroes.',
  faction: 'bronze',
  restriction: { factions: ['bronze', 'clockwork'] },
  rarity: 'uncommon',
  price: 200,
  cost: 3,
  speed: 'instant',
  onPlay(ctx) {
    for (const unit of alliesOf(ctx, ctx.owner)) {
      buffThisPhase(ctx, unit, 3)
    }
  },
  ai: { value: 5, tags: ['buff'] },
  art: {
    subject:
      'Might of Lost Time: a huge glowing fist-shaped aura of raw power, in a dark forest clearing, diagonal dynamic composition, emerald accents, ancient bronze-age empire style'
  }
})
