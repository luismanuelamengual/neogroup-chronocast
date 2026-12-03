import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageAlly, markPreyAlly, randomAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'maw-the-elder-rex',
  type: 'ally',
  name: 'Maw, the Elder Rex',
  text: 'When it enters: a random enemy ally becomes your Prey and takes 7 earth damage.',
  flavor: 'Older than the jungle, and hungrier.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['eclipse'] },
  rarity: 'exotic',
  price: 2120,
  element: 'earth',
  weak: ['ice'],
  cost: 7,
  tribe: 'saurian',
  keywords: ['charge', 'unique'],
  attack: 10,
  health: 16,
  onEnter(ctx) {
    const prey = randomAlly(ctx, ctx.opponent)

    if (prey) {
      markPreyAlly(ctx, prey)
      damageAlly(ctx, prey, 7, 'earth')
    }
  },
  ai: { value: 6, tags: ['removal'] },
  art: {
    subject:
      'an enormous ancient tyrannosaurus with moss-covered scales, broken teeth and tribal war paint, roaring over a prehistoric jungle'
  }
})
