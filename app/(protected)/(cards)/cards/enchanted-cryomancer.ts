import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, damageAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'enchanted-cryomancer',
  type: 'ally',
  name: 'Enchanted Cryomancer',
  text: 'When it enters: deal 3 arcane damage to a frozen enemy ally.',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['dawn'] },
  rarity: 'common',
  resist: ['arcane'],
  price: 60,
  cost: 4,
  tribe: 'magus',
  keywords: ['ranged'],
  attack: 3,
  health: 6,
  onEnter(ctx) {
    const frozen = alliesOf(ctx, ctx.opponent).find((unit) => ctx.engine.isFrozen(unit))

    if (frozen) {
      damageAlly(ctx, frozen, 3, 'arcane')
    }
  },
  ai: { value: 3, tags: ['removal'] },
  art: {
    subject:
      'Enchanted Cryomancer: a muscular young gnome woman with deep brown skin, a shaved head and a gap-toothed grin, wearing a deep hood, dressed in star-embroidered indigo robes, forming a shard of ice, with a fierce scowl, saffron yellow accents, medieval magic order style'
  }
})
