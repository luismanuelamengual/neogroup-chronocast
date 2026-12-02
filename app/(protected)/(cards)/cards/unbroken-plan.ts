import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { gainEnergy, seekTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'unbroken-plan',
  type: 'ability',
  subtype: 'program',
  name: 'Unbroken Plan',
  text: 'Draw the first Drifter of your deck and your hero gains 1 energy.',
  flavor: 'The plan survived contact with the enemy.',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  price: 140,
  cost: 2,
  onPlay(ctx) {
    seekTribe(ctx, ctx.owner, 'drifter')
    gainEnergy(ctx, ctx.owner, 1)
  },
  ai: { value: 2, tags: ['draw', 'energy', 'tribe'] },
  art: {
    subject:
      'Unbroken Plan: a battle map table with glowing pieces and arrows, in a dark forest clearing, close-up filling the frame, indigo accents, warrior style'
  }
})
