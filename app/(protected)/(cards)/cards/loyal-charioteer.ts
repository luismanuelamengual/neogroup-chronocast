import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { grantKeyword, neighbors, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'loyal-charioteer',
  type: 'ally',
  name: 'Loyal Charioteer',
  text: 'When it enters: the allies next to it gain Guardian.',
  flavor: 'The horses trust him. So does the legion.',
  faction: 'bronze',
  restriction: { factions: ['bronze'], sides: ['dawn'] },
  rarity: 'common',
  price: 50,
  cost: 3,
  tribe: 'legionnaire',
  keywords: ['guardian', 'retaliate'],
  attack: 1,
  health: 2,
  onEnter(ctx) {
    for (const unit of neighbors(ctx)) {
      grantKeyword(ctx, unit, 'guardian')
    }
  },
  ability: {
    name: 'Formation',
    text: 'An ally of yours gains Guardian.',
    cost: 2,
    targets: ['friendlyAlly'],
    activate(ctx) {
      const unit = unitAt(ctx, ctx.targets[0])

      if (unit) {
        grantKeyword(ctx, unit, 'guardian')
      }
    },
    ai: { tags: [] }
  },
  ai: { value: 2 },
  art: {
    subject:
      'Loyal Charioteer: a willowy middle-aged man with light brown skin, platinum blond hair in cornrows, heavy stubble and a beauty mark, wearing a plumed Greek helmet, dressed in a Greek hoplite panoply with a horsehair crest, cracking a whip from a bronze chariot, with a mischievous wink, amber accents, ancient bronze-age empire style'
  }
})
