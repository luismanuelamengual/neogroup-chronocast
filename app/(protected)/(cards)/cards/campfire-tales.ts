import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { gainEnergy, healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'campfire-tales',
  type: 'ability',
  subtype: 'instinct',
  name: 'Campfire Tales',
  text: 'Your allies heal 6 and your hero gains 1 energy.',
  flavor: 'Every scar has a story worth telling.',
  faction: 'primal',
  restriction: { sides: ['dawn'] },
  rarity: 'rare',
  price: 380,
  cost: 3,
  onPlay(ctx) {
    healAllAllies(ctx, ctx.owner, 6)
    gainEnergy(ctx, ctx.owner, 1)
  },
  ai: { value: 3, tags: ['defense'] },
  art: {
    subject:
      'Campfire Tales: a crackling campfire in a cave mouth at night, sparks rising, hide drums and bone cups around it, warm orange accents, prehistoric jungle era style'
  }
})
