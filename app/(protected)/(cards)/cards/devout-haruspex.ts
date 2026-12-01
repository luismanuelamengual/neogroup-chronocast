import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'devout-haruspex',
  type: 'ally',
  name: 'Devout Haruspex',
  text: 'When it enters: put the first Oracle of your deck on top of it.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'common',
  resist: ['light'],
  price: 50,
  cost: 3,
  tribe: 'oracle',
  attack: 3,
  health: 6,
  onEnter(ctx) {
    seekTribe(ctx, ctx.owner, 'oracle', 'top')
  },
  ai: { value: 3, tags: ['tribe'] },
  art: {
    subject:
      'Devout Haruspex: a muscular middle-aged woman with sun-weathered bronze skin, jet black hair spiky and a scar across one eye, wearing a golden diadem, dressed in a sea-green himation with pearl strands, reading signs in a golden bowl, with grim determination, tangerine accents, mystic healer style'
  }
})
