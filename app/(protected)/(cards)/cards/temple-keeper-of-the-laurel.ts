import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies, tribeAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'temple-keeper-of-the-laurel',
  type: 'ally',
  name: 'Temple Keeper of the Laurel',
  text: 'When it enters: if you have another Oracle, your allies heal 4.',
  faction: 'bronze',
  restriction: { factions: ['bronze'] },
  rarity: 'uncommon',
  resist: ['light'],
  price: 180,
  cost: 3,
  tribe: 'oracle',
  attack: 3,
  health: 6,
  onEnter(ctx) {
    if (tribeAllies(ctx, ctx.owner, 'oracle', true).length > 0) {
      healAllAllies(ctx, ctx.owner, 4)
    }
  },
  ai: { value: 5, tags: ['tribe'] },
  art: {
    subject:
      'Temple Keeper of the Laurel: a petite elderly woman with freckled fair skin, snow-white hair in a single long braid and a monocle, dressed in a saffron chiton with gold arm bands, holding a ring of iron keys, with a mischievous wink, amber accents, ancient bronze-age empire style'
  }
})
