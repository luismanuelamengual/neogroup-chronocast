import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, heal, self, slotOf } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'maw-of-the-endless-night',
  type: 'ally',
  name: 'Maw of the Endless Night',
  text: 'When it attacks: it gains +3 attack and heals 3.',
  flavor: 'Each bite makes it hungrier.',
  faction: 'void',
  restriction: { factions: ['void'], sides: ['dawn'] },
  rarity: 'epic',
  price: 1400,
  cost: 7,
  tribe: 'horror',
  keywords: ['lifesteal'],
  attack: 8,
  health: 13,
  onAttack(ctx) {
    buffSelf(ctx, 3, 0)

    const unit = self(ctx)
    const ref = unit && slotOf(ctx, unit)

    if (ref) {
      heal(ctx, ref, 3)
    }
  },
  ai: { value: 7, tags: ['aggro'] },
  art: {
    subject:
      'Maw of the Endless Night: a writhing shadow horror made of mouths and tentacles emerging from a starless void rift, dark end-of-time void style'
  }
})
