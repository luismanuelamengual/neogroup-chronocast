import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { returnAt, unitAt } from '@/app/(protected)/(engine)/effects'
import { getCard } from '@/app/(protected)/(engine)/utils/registry'

export default defineCard({
  id: 'hex-of-the-enchanted-wood',
  type: 'ability',
  subtype: 'spell',
  name: 'Hex of the Enchanted Wood',
  text: "Return an enemy ally that costs 3 or less to its owner's hand. Fast.",
  flavor: 'The trees remember who cut them.',
  faction: 'arcane',
  restriction: { factions: ['arcane'] },
  rarity: 'uncommon',
  price: 140,
  cost: 2,
  speed: 'fast',
  targets: ['enemyAlly'],
  onPlay(ctx) {
    const unit = unitAt(ctx, ctx.targets[0])

    if (unit && getCard(unit.cardId).cost <= 3) {
      returnAt(ctx, ctx.targets[0])
    }
  },
  ai: { value: 2, tags: ['removal'] },
  art: {
    subject:
      'Hex of the Enchanted Wood: a glowing hex sigil burning in the air, above a calm lake at dusk, diagonal dynamic composition, saffron yellow accents, medieval magic order style'
  }
})
