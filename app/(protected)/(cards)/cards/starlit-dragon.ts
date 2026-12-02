import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { stunRandomAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'starlit-dragon',
  type: 'ally',
  name: 'Starlit Dragon',
  text: 'When it enters: stun a random enemy ally.',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['eclipse'] },
  rarity: 'uncommon',
  resist: ['fire'],
  weak: ['ice'],
  price: 200,
  cost: 4,
  tribe: 'drake',
  keywords: ['flying'],
  attack: 6,
  health: 8,
  onEnter(ctx) {
    stunRandomAlly(ctx, ctx.opponent)
  },
  ai: { value: 5, tags: ['removal'] },
  art: {
    subject:
      'Starlit Dragon: a dragon with sapphire scales and a crown of horns, standing proud on a rock, amber accents, medieval magic order style'
  }
})
