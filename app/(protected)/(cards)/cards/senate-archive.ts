import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAt, slotsNextTo, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'senate-archive',
  type: 'artifact',
  name: 'Senate Archive',
  text: 'Consult (2⚡): an ally of yours next to another ally gains +1 attack and +1 health.',
  flavor: 'The empire remembers everything. For a price.',
  faction: 'bronze',
  restriction: { factions: ['bronze'] },
  rarity: 'common',
  price: 60,
  cost: 1,
  ability: {
    name: 'Consult',
    text: 'An ally of yours next to another ally gains +1 attack and +1 health.',
    cost: 2,
    resource: 'energy',
    ai: { tags: ['buff'] },
    targets: ['friendlyAlly'],
    activate(ctx) {
      const target = ctx.targets[0]

      if (slotsNextTo(ctx, target).some((ref) => unitAt(ctx, ref))) {
        buffAt(ctx, target, 1, 1)
      }
    }
  },
  ai: { value: 2, tags: ['buff'] },
  art: {
    subject:
      'Senate Archive: tall marble shelves full of scrolls and wax tablets behind bronze gates, a single scroll unrolling and glowing gold, red and gold accents, ancient bronze-age empire style'
  }
})
