import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'chimera-of-the-sun-temple',
  type: 'ally',
  name: 'Chimera of the Sun Temple',
  text: 'When it dies: your other allies gain +1 attack and +2 health.',
  faction: 'bronze',
  restriction: { factions: ['bronze'], sides: ['eclipse'] },
  rarity: 'epic',
  element: 'light',
  resist: ['earth'],
  weak: ['acid'],
  price: 1200,
  cost: 4,
  tribe: 'colossus',
  keywords: ['guardian'],
  attack: 4,
  health: 12,
  onDeath(ctx) {
    buffAllies(ctx, ctx.owner, 1, 2, true)
  },
  ai: { value: 5, tags: ['buff', 'defense'] },
  art: {
    subject:
      'Chimera of the Sun Temple: a chimera with a storm-grey hide and old battle scars, baring its teeth, tangerine accents, ancient bronze-age empire style'
  }
})
