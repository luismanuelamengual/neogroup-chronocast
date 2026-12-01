import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, burn, slotOf } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'bounty-hunter-of-flame',
  type: 'ally',
  name: 'Bounty Hunter of Flame',
  text: 'When it enters: burn every enemy ally (1).',
  flavor: 'Wanted: anyone flammable.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'legendary',
  element: 'fire',
  price: 2300,
  cost: 5,
  attack: 6,
  health: 12,
  onEnter(ctx) {
    for (const unit of alliesOf(ctx, ctx.opponent)) {
      const ref = slotOf(ctx, unit)

      if (ref) {
        burn(ctx, ref, 1)
      }
    }
  },
  ai: { value: 5 },
  art: {
    subject:
      'Bounty Hunter of Flame: a willowy elderly halfling woman with deep brown skin, silver hair in twin buns and heterochromatic eyes, wearing a bowler hat, dressed in a kimono with brass shoulder plates, holding a wanted poster and a coiled lasso, with wide-eyed wonder, turquoise accents, mage style'
  }
})
