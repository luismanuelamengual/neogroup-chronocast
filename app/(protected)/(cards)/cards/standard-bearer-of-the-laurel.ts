import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { grantKeyword, tribeAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'standard-bearer-of-the-laurel',
  type: 'ally',
  name: 'Standard-Bearer of the Laurel',
  text: 'When it enters: your other Legionnaires gain Shield.',
  faction: 'bronze',
  restriction: { factions: ['bronze'], sides: ['dawn'] },
  rarity: 'uncommon',
  price: 200,
  cost: 4,
  tribe: 'legionnaire',
  keywords: ['shield'],
  attack: 6,
  health: 10,
  onEnter(ctx) {
    for (const unit of tribeAllies(ctx, ctx.owner, 'legionnaire', true)) {
      grantKeyword(ctx, unit, 'shield')
    }
  },
  ai: { value: 6, tags: ['defense', 'tribe'] },
  art: {
    subject:
      'Standard-Bearer of the Laurel: a broad-shouldered adult man with sun-weathered bronze skin, ash brown hair in a wild mane, a full beard and an eyepatch, wearing a plain bronze helm, dressed in light skirmisher leathers with bronze bracers, raising an eagle standard, with wide-eyed wonder, turquoise accents, ancient bronze-age empire style'
  }
})
