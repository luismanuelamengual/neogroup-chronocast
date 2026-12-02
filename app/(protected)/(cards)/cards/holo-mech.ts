import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffThisPhase, isEnhanced, self } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'holo-mech',
  type: 'ally',
  name: 'Holo Mech',
  text: 'When it attacks: if it is Enhanced, it gains +3 attack this phase.',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['eclipse'] },
  rarity: 'uncommon',
  element: 'sonic',
  weak: ['lightning'],
  price: 200,
  cost: 5,
  tribe: 'cyborg',
  keywords: ['flying', 'agile'],
  attack: 6,
  health: 10,
  onAttack(ctx) {
    const unit = self(ctx)

    if (unit && isEnhanced(unit)) {
      buffThisPhase(ctx, unit, 3)
    }
  },
  ai: { value: 5, tags: ['aggro'] },
  art: {
    subject:
      'Holo Mech: a mech built of polished brass with ruby lenses, with a spinning propeller, banking through the air, neon cyberpunk future style'
  }
})
