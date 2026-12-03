import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'colossus-of-the-seven-hills',
  type: 'ally',
  name: 'Colossus of the Seven Hills',
  text: 'When it enters: your hero heals 10.',
  flavor: 'The empire built it to guard a city. Now it guards an era.',
  faction: 'bronze',
  restriction: { factions: ['bronze'], sides: ['dawn'] },
  rarity: 'legendary',
  price: 1600,
  cost: 7,
  tribe: 'colossus',
  keywords: ['guardian', 'retaliate'],
  attack: 8,
  health: 21,
  onEnter(ctx) {
    healHero(ctx, 10)
  },
  ai: { value: 7, tags: ['defense', 'heal'] },
  art: {
    subject:
      'Colossus of the Seven Hills: a towering bronze colossus with a laurel crown and a cracked round shield, standing over marble temples at sunrise, ancient bronze-age empire style'
  }
})
