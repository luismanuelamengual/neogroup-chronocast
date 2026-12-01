import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { heal, slotOf, tribeAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'satyr-of-renewal',
  type: 'ally',
  name: 'Satyr of the Revels',
  text: 'At the start of each phase: your Fae heal 2.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  resist: ['arcane'],
  weak: ['shadow'],
  price: 50,
  cost: 4,
  tribe: 'fae',
  attack: 3,
  health: 5,
  onPhaseStart(ctx) {
    for (const unit of tribeAllies(ctx, ctx.owner, 'fae')) {
      const ref = slotOf(ctx, unit)

      if (ref) {
        heal(ctx, ref, 2)
      }
    }
  },
  ai: { value: 2, tags: ['heal'] },
  art: {
    subject:
      'Satyr of the Revels: a satyr with snowy coat and silver mane and small curled horns, charging head-on, saffron yellow accents, mystic healer style'
  }
})
