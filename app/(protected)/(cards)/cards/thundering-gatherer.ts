import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageRandomAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'thundering-gatherer',
  type: 'ally',
  name: 'Thundering Gatherer',
  text: 'When a trap of yours goes off: deal 2 damage to a random enemy ally.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['eclipse'] },
  rarity: 'uncommon',
  resist: ['ice'],
  price: 200,
  cost: 4,
  tribe: 'caveborn',
  keywords: ['charge'],
  attack: 6,
  health: 8,
  onTrapTriggered(ctx) {
    damageRandomAlly(ctx, ctx.opponent, 2)
  },
  ai: { value: 5, tags: ['removal'] },
  art: {
    subject:
      'Thundering Gatherer: a hunched elderly man with freckled fair skin, salt-and-pepper hair in a messy bun, a thin mustache and a gap-toothed grin, wearing feathers tied in the hair, dressed in a leopard-skin wrap with bone beads, gripping a well-worn weapon, crouched low, with a sly grin, magenta accents, prehistoric jungle era style'
  }
})
