import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, buffSelf, isTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'gorraks-cave-bear',
  type: 'ally',
  name: "Gorrak's Cave Bear",
  text: 'When another Beast of yours enters: it gains +1 attack and +1 health. At the start of each phase: it gains +1 attack and +1 health.',
  faction: 'primal',
  restriction: { factions: ['primal'] },
  rarity: 'legendary',
  price: 1520,
  cost: 6,
  tribe: 'beast',
  keywords: ['unique', 'retaliate'],
  attack: 5,
  health: 14,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'beast')) {
      buff(ctx, ally, 1, 1)
    }
  },
  onPhaseStart(ctx) {
    buffSelf(ctx, 1, 1)
  },
  ai: { value: 7, tags: ['buff', 'tribe'] },
  art: {
    subject:
      "Gorrak's Cave Bear: a bear with striped ginger fur and a broad antler rack, circling warily, turquoise accents, prehistoric jungle era style"
  }
})
