import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { heal, slotOf, tribeAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'old-tusk',
  type: 'ally',
  reward: true,
  name: 'Old Scar, the Entelodont',
  text: 'At the start of each phase: your other Beasts heal 3.',
  flavor: "Ooma's oldest companion, and her heaviest.",
  faction: 'primal',
  restriction: { heroes: ['ooma-bonewhisper'] },
  rarity: 'legendary',
  cost: 4,
  tribe: 'beast',
  keywords: ['guardian', 'retaliate'],
  attack: 5,
  health: 11,
  onPhaseStart(ctx) {
    for (const unit of tribeAllies(ctx, ctx.owner, 'beast', true)) {
      const ref = slotOf(ctx, unit)

      if (ref) {
        heal(ctx, ref, 3)
      }
    }
  },
  ai: { value: 5, tags: ['heal'] },
  art: {
    subject:
      'Old Scar, the Entelodont: a huge menacing prehistoric hell pig with a scarred hide, bristling dark mane and massive tusked jaws wide open, charging head-on toward the viewer through a burning jungle, eyes glowing with rage, low angle, prehistoric jungle era style'
  }
})
