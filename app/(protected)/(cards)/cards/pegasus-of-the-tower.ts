import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'pegasus-of-the-tower',
  type: 'ally',
  name: 'Pegasus of the Tower',
  text: 'When it enters: put the first Fae of your deck on top of it.',
  faction: 'arcane',
  restriction: { factions: ['arcane'] },
  rarity: 'common',
  resist: ['arcane'],
  weak: ['shadow'],
  price: 50,
  cost: 3,
  tribe: 'fae',
  keywords: ['flying'],
  attack: 3,
  health: 3,
  onEnter(ctx) {
    seekTribe(ctx, ctx.owner, 'fae', 'top')
  },
  ai: { value: 2, tags: ['tribe'] },
  art: {
    subject:
      'Pegasus of the Tower: a pegasus with pale blue skin and starry hair and a trail of glowing pollen, circling warily, rose pink accents, medieval magic order style'
  }
})
