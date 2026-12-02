import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { grantKeyword, isTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'dryad-of-the-archmage',
  type: 'ally',
  name: 'Dryad of the Archmage',
  text: 'When another Fae of yours enters: it gains Shield.',
  faction: 'arcane',
  restriction: { factions: ['arcane'] },
  rarity: 'uncommon',
  resist: ['arcane'],
  weak: ['shadow'],
  price: 200,
  cost: 5,
  tribe: 'fae',
  keywords: ['flying', 'shield'],
  attack: 5,
  health: 12,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'fae')) {
      grantKeyword(ctx, ally, 'shield')
    }
  },
  ai: { value: 6, tags: ['defense', 'tribe'] },
  art: {
    subject:
      'Dryad of the Archmage: a dryad with dappled grey coat and gold mane and moth wings, turning its head toward the viewer, teal accents, medieval magic order style'
  }
})
