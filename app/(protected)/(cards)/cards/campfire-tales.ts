import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies, healHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'campfire-tales',
  type: 'ability',
  subtype: 'instinct',
  name: 'Campfire Tales',
  text: 'Your allies heal 4 and your hero heals 4.',
  flavor: 'Every scar has a story worth telling.',
  faction: 'primal',
  restriction: { factions: ['primal'] },
  rarity: 'common',
  price: 60,
  cost: 2,
  onPlay(ctx) {
    healAllAllies(ctx, ctx.owner, 4)
    healHero(ctx, 4)
  },
  ai: { value: 3, tags: ['heal'] },
  art: {
    subject:
      'Campfire Tales: a crackling campfire in a cave mouth at night, sparks rising, hide drums and bone cups around it, warm orange accents, prehistoric jungle era style'
  }
})
