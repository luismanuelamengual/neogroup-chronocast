import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekType } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'sharp-jerkin',
  type: 'armor',
  subtype: 'suit',
  name: 'Sharp Jerkin',
  text: 'When it is equipped: put the first attachment of your deck on top of it.',
  flavor: 'Hug at your own risk.',
  faction: 'neon',
  restriction: { factions: ['neon'] },
  rarity: 'rare',
  price: 540,
  cost: 5,
  armor: 4,
  durability: 4,
  onPlay(ctx) {
    seekType(ctx, ctx.owner, 'attachment', 'top')
  },
  ai: { value: 6 },
  art: {
    subject:
      'Sharp Jerkin: a single jerkin made of pale ash wood wrapped in red cloth, resting on a velvet cloth, close-up filling the frame, amber accents, hunter style'
  }
})
