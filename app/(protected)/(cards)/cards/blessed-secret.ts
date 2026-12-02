import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, enhancedAllies, heal, slotOf } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'blessed-secret',
  type: 'ability',
  subtype: 'program',
  name: 'Chrome Secret',
  text: 'Your Enhanced allies heal 5 and gain +1 health.',
  flavor: 'The gods keep secrets too.',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['eclipse'] },
  rarity: 'common',
  price: 50,
  cost: 2,
  onPlay(ctx) {
    for (const unit of enhancedAllies(ctx, ctx.owner)) {
      const ref = slotOf(ctx, unit)

      if (ref) {
        heal(ctx, ref, 5)
        buff(ctx, unit, 0, 1)
      }
    }
  },
  ai: { value: 2, tags: ['defense'] },
  art: {
    subject:
      'Chrome Secret: a sealed envelope with a glowing wax seal, half hidden in shadow, over rooftops at night, bursting toward the viewer, gold accents, mystic healer style'
  }
})
