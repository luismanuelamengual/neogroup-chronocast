import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, enhancedAllies, heal, slotOf } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'holo-secret',
  type: 'ability',
  subtype: 'program',
  name: 'Holo Secret',
  text: 'Your Enhanced allies gain +2 attack and heal 4.',
  flavor: 'Encrypted twice, whispered once.',
  faction: 'neon',
  restriction: { factions: ['neon'] },
  rarity: 'uncommon',
  price: 180,
  cost: 3,
  onPlay(ctx) {
    for (const unit of enhancedAllies(ctx, ctx.owner)) {
      const ref = slotOf(ctx, unit)

      buff(ctx, unit, 2, 0)

      if (ref) {
        heal(ctx, ref, 4)
      }
    }
  },
  ai: { value: 4, tags: ['buff'] },
  art: {
    subject:
      'Holo Secret: a sealed envelope with a glowing wax seal, half hidden in shadow, over a desert of red dunes, seen from above, teal accents, neon cyberpunk future style'
  }
})
