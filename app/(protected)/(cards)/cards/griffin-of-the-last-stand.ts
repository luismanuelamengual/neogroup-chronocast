import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, seekTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'griffin-of-the-last-stand',
  type: 'ally',
  name: 'Griffin of the Last Stand',
  text: 'When it enters: put the first Colossus of your deck on top of it. When it attacks: it gains +1 attack.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'uncommon',
  resist: ['earth'],
  weak: ['acid'],
  price: 180,
  cost: 4,
  tribe: 'colossus',
  keywords: ['flying', 'retaliate'],
  attack: 5,
  health: 10,
  onEnter(ctx) {
    seekTribe(ctx, ctx.owner, 'colossus', 'top')
  },
  onAttack(ctx) {
    buffSelf(ctx, 1, 0)
  },
  ai: { value: 5, tags: ['buff', 'tribe'] },
  art: {
    subject:
      'Griffin of the Last Stand: a griffin with sea-green scales and a red war banner tied to it, rearing up, gold accents, warrior style'
  }
})
