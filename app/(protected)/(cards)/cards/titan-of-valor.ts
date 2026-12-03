import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'titan-of-valor',
  type: 'ally',
  name: 'Titan of Valor',
  text: 'When it attacks: it gains +1 attack.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  resist: ['earth'],
  weak: ['acid'],
  price: 50,
  cost: 4,
  tribe: 'colossus',
  attack: 3,
  health: 2,
  onAttack(ctx) {
    buffSelf(ctx, 1, 0)
  },
  ability: {
    name: 'Grow',
    text: 'It gains +2 attack and +1 health.',
    cost: 2,
    activate(ctx) {
      buffSelf(ctx, 2, 1)
    },
    ai: { tags: ['buff'] }
  },
  ai: { value: 2, tags: ['aggro', 'buff'] },
  art: {
    subject:
      'Titan of Valor: a titan with marble-white skin and a bronze shield strapped to it, prowling low, cobalt blue accents, warrior style'
  }
})
