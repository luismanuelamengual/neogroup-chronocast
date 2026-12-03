import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { grantKeyword, self } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'jetpack-courier',
  type: 'ally',
  name: 'Jetpack Courier',
  text: 'While it has 2 or more attachments, it has Flying.',
  faction: 'neon',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  tribe: 'cyborg',
  attack: 2,
  health: 3,
  auraKeywords(ctx, unit) {
    return unit.uid === ctx.self.uid && (unit.attachments?.length ?? 0) >= 2 ? ['flying'] : []
  },
  ability: {
    name: 'Camouflage',
    text: 'It gains Stealth.',
    cost: 2,
    activate(ctx) {
      const unit = self(ctx)

      if (unit) {
        grantKeyword(ctx, unit, 'stealth')
      }
    },
    ai: { tags: [] }
  },
  ai: { value: 4 },
  art: {
    subject:
      'Jetpack Courier: a cyborg courier with a twin-thruster jetpack hovering between skyscrapers, full body, orange accents, neon cyberpunk future style'
  }
})
