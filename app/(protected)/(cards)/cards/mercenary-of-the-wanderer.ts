import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { heal, slotOf, tribeAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'mercenary-of-the-wanderer',
  type: 'ally',
  name: 'Mercenary of the Wanderer',
  text: 'At the start of each phase: your other Drifters heal 2.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'uncommon',
  price: 160,
  cost: 4,
  tribe: 'drifter',
  keywords: ['guardian', 'agile'],
  attack: 2,
  health: 7,
  onPhaseStart(ctx) {
    for (const unit of tribeAllies(ctx, ctx.owner, 'drifter', true)) {
      const ref = slotOf(ctx, unit)

      if (ref) {
        heal(ctx, ref, 2)
      }
    }
  },
  ability: {
    name: 'Bandage',
    text: 'An ally of yours heals 4.',
    cost: 2,
    targets: ['friendlyAlly'],
    activate(ctx) {
      heal(ctx, ctx.targets[0], 4)
    },
    ai: { tags: [] }
  },
  ai: { value: 4, tags: ['defense', 'tribe'] },
  art: {
    subject:
      'Mercenary of the Wanderer: a petite elderly dwarf woman with warm beige skin, silver hair in a messy bun and heavy golden earrings, wearing a turban, dressed in a Renaissance doublet with mismatched armor pieces, resting a notched greatsword on the shoulder, with a confident smirk, violet accents, time rift wanderer style'
  }
})
