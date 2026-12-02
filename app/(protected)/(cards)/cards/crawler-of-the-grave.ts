import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { discardSize, grantKeyword, self } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'crawler-of-the-grave',
  type: 'ally',
  name: 'Crawler of the Grave',
  text: 'When it enters: if your discard pile has 6 or more cards, it gains Lifesteal.',
  faction: 'void',
  restriction: { factions: ['void'], sides: ['eclipse'] },
  rarity: 'common',
  resist: ['shadow'],
  weak: ['sonic'],
  price: 50,
  cost: 1,
  tribe: 'horror',
  attack: 1,
  health: 4,
  onEnter(ctx) {
    const unit = self(ctx)

    if (unit && discardSize(ctx, ctx.owner) >= 6) {
      grantKeyword(ctx, unit, 'lifesteal')
    }
  },
  ai: { value: 2, tags: ['sacrifice'] },
  art: {
    subject:
      'Crawler of the Grave: a crawler with oily black flesh with ultraviolet eyes and a gaping maw in its chest, mid-stride, rose pink accents, dark end-of-time void style'
  }
})
