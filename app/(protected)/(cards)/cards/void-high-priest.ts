import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, isCursed } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'void-high-priest',
  type: 'ally',
  name: 'Void High Priest',
  text: 'When an enemy ally with a curse dies: it gains +2 attack and +2 health.',
  faction: 'void',
  restriction: { factions: ['void'] },
  rarity: 'uncommon',
  price: 160,
  cost: 4,
  tribe: 'cultist',
  attack: 2,
  health: 3,
  onEnemyAllyDeath(ctx, unit) {
    if (isCursed(unit)) {
      buffSelf(ctx, 2, 2)
    }
  },
  ai: { value: 3, tags: ['buff'] },
  art: {
    subject:
      'Void High Priest: a gaunt high priest in tattered black and violet robes raising a staff topped with a void orb, cursed runes floating around him, full body, purple accents, dark end-of-time void style'
  }
})
