import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { grantKeyword, isEnhanced, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'overclock-hacker',
  type: 'ally',
  name: 'Overclock Hacker',
  text: 'Your Enhanced allies (with an implant) have Stealth until they attack.',
  faction: 'neon',
  restriction: { sides: ['dawn'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  tribe: 'netrunner',
  attack: 1,
  health: 2,
  auraKeywords(ctx, unit) {
    return isEnhanced(unit) && !unit.hasAttacked ? ['stealth'] : []
  },
  ability: {
    name: 'Cloak',
    text: 'An ally of yours gains Stealth.',
    cost: 2,
    targets: ['friendlyAlly'],
    activate(ctx) {
      const unit = unitAt(ctx, ctx.targets[0])

      if (unit) {
        grantKeyword(ctx, unit, 'stealth')
      }
    },
    ai: { tags: [] }
  },
  ai: { value: 4 },
  art: {
    subject:
      'Overclock Hacker: a hooded netrunner with glowing cybernetic eyes typing on a holographic keyboard, overheating rigs and cables around, purple and teal glow, teal accents, neon cyberpunk future style'
  }
})
