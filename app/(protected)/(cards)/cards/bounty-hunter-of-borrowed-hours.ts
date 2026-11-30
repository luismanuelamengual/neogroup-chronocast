import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, buffSelf } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'bounty-hunter-of-borrowed-hours',
  type: 'ally',
  name: 'Bounty Hunter of Borrowed Hours',
  text: 'When it enters: if the enemy has more allies than you, it gains +2 attack.',
  flavor: 'He collects debts in minutes and seconds.',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  element: 'time',
  price: 140,
  cost: 2,
  keywords: ['flying'],
  attack: 3,
  health: 3,
  onEnter(ctx) {
    if (alliesOf(ctx, ctx.opponent).length > alliesOf(ctx, ctx.owner).length) {
      buffSelf(ctx, 2, 0)
    }
  },
  ai: { value: 2 },
  art: {
    subject:
      'Bounty Hunter of Borrowed Hours: a lanky middle-aged man with golden skin, platinum blond hair in a sharp bob, heavy stubble and heterochromatic eyes, wearing a fur hat, dressed in a medieval tabard over a space suit liner, holding a wanted poster and a coiled lasso, with wide-eyed wonder, lime green accents, time rift wanderer style'
  }
})
