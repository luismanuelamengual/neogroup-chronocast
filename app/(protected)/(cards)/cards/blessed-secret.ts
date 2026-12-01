import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { enhancedAllies, heal, healHero, slotOf } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'blessed-secret',
  type: 'ability',
  subtype: 'program',
  name: 'Blessed Secret',
  text: 'Your hero heals 3 and your Enhanced allies heal 3.',
  flavor: 'The gods keep secrets too.',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['eclipse'] },
  rarity: 'common',
  price: 50,
  cost: 2,
  onPlay(ctx) {
    healHero(ctx, 3)

    for (const unit of enhancedAllies(ctx, ctx.owner)) {
      const ref = slotOf(ctx, unit)

      if (ref) {
        heal(ctx, ref, 3)
      }
    }
  },
  ai: { value: 2, tags: ['heal'] },
  art: {
    subject:
      'Blessed Secret: a sealed envelope with a glowing wax seal, half hidden in shadow, over rooftops at night, bursting toward the viewer, gold accents, mystic healer style'
  }
})
