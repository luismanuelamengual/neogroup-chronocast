import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { discardRandom } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'thief-of-dusk',
  type: 'ally',
  name: 'Thief of the Bazaar',
  text: 'When it attacks the enemy hero: the enemy discards a random card.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'uncommon',
  price: 150,
  cost: 4,
  tribe: 'drifter',
  keywords: ['stealth'],
  attack: 4,
  health: 4,
  onAttack(ctx, target) {
    if (target.slot === 'hero') {
      discardRandom(ctx, ctx.opponent)
    }
  },
  ai: { value: 3 },
  art: {
    subject:
      "Thief of Dusk: a grinning thief in a purple hood slipping a hand into a noble's satchel as the sun sets, dark ritual mood"
  }
})
