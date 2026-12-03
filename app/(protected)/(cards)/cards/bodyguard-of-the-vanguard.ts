import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { grantKeyword, isTribe, self } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'bodyguard-of-the-vanguard',
  type: 'ally',
  name: 'Bodyguard of the Vanguard',
  text: 'When another Enforcer of yours enters: it gains Guardian.',
  flavor: 'Every blow aimed at you hits her first.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'uncommon',
  price: 180,
  cost: 3,
  tribe: 'enforcer',
  keywords: ['retaliate'],
  attack: 2,
  health: 4,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'enforcer')) {
      grantKeyword(ctx, ally, 'guardian')
    }
  },
  ability: {
    name: 'Shield Up',
    text: 'It gains Guardian.',
    cost: 1,
    activate(ctx) {
      const unit = self(ctx)

      if (unit) {
        grantKeyword(ctx, unit, 'guardian')
      }
    },
    ai: { tags: [] }
  },
  ai: { value: 5, tags: ['heal'] },
  art: {
    subject:
      'Bodyguard of the Vanguard: a willowy adult android woman with a smooth metal scalp and a bandaged forehead, wearing a tinted visor, dressed in a hooded street jacket with glowing seams, raising a riot shield, with a haunted stare, crimson accents, warrior style'
  }
})
