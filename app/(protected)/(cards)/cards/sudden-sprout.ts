import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAt, isTribe, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'sudden-sprout',
  type: 'ability',
  subtype: 'instinct',
  name: 'Sudden Sprout',
  text: 'An ally of yours gains +2 attack and +2 health (+3 and +4 if it is a Saurian).',
  flavor: 'Overnight, the jungle doubles.',
  faction: 'primal',
  restriction: { factions: ['primal'] },
  rarity: 'common',
  price: 60,
  cost: 1,
  targets: ['friendlyAlly'],
  onPlay(ctx) {
    const unit = unitAt(ctx, ctx.targets[0])
    const saurian = !!unit && isTribe(unit, 'saurian')

    buffAt(ctx, ctx.targets[0], saurian ? 3 : 2, saurian ? 4 : 2)
  },
  ai: { value: 3, tags: ['buff'] },
  art: {
    subject:
      'Sudden Sprout: a burst of fresh green shoots and ferns erupting from cracked earth, glowing spores, close-up filling the frame, lime accents, prehistoric jungle era style'
  }
})
