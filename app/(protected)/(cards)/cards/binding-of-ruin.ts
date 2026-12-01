import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { returnAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'binding-of-ruin',
  type: 'ability',
  subtype: 'spell',
  name: 'Binding of Ruin',
  text: 'Return an ally of yours to your hand. Fast.',
  flavor: 'Chains forged from broken things.',
  faction: 'arcane',
  restriction: { factions: ['arcane'] },
  rarity: 'common',
  price: 50,
  cost: 1,
  speed: 'fast',
  targets: ['friendlyAlly'],
  onPlay(ctx) {
    returnAt(ctx, ctx.targets[0])
  },
  ai: { value: 3, tags: ['removal'] },
  art: {
    subject:
      'Binding of Ruin: glowing chains coiling tightly around nothing, locking shut, above a calm lake at dusk, bursting toward the viewer, gold accents, mage style'
  }
})
