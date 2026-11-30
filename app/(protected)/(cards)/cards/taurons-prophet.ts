import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies, buffTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'taurons-prophet',
  type: 'ally',
  name: "Tauron's Prophet",
  text: 'When it enters: your other Oracles gain +1 health. When it dies: your other allies gain +1 attack.',
  faction: 'bronze',
  restriction: { factions: ['bronze'] },
  rarity: 'legendary',
  resist: ['light'],
  price: 2320,
  cost: 5,
  tribe: 'oracle',
  keywords: ['shield', 'unique'],
  attack: 5,
  health: 13,
  onDeath(ctx) {
    buffAllies(ctx, ctx.owner, 1, 0, true)
  },
  onEnter(ctx) {
    buffTribe(ctx, ctx.owner, 'oracle', 0, 1, true)
  },
  ai: { value: 7, tags: ['buff', 'tribe'] },
  art: {
    subject:
      "Tauron's Prophet: an athletic adult woman with pale skin, chestnut hair in a topknot and a monocle, wearing a sheer veil, dressed in linen robes painted with eye symbols, pointing at the sky with a scroll, with a mischievous wink, rose pink accents, ancient bronze-age empire style"
  }
})
