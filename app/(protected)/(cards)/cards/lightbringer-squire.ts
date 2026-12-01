import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, damageRandomAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'lightbringer-squire',
  type: 'ally',
  name: 'Lightbringer Squire',
  text: 'When it enters: deal 2 light damage to the enemy hero and 2 to a random enemy ally.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'common',
  element: 'light',
  price: 50,
  cost: 3,
  tribe: 'drifter',
  attack: 2,
  health: 5,
  onEnter(ctx) {
    damage(ctx, { player: ctx.opponent, slot: 'hero' }, 2, 'light')
    damageRandomAlly(ctx, ctx.opponent, 2, 'light')
  },
  ai: { value: 3 },
  art: {
    subject:
      'Lightbringer Squire: a young squire holding up a lantern that shoots a beam of sunlight, eager grin, white tabard, mystic healer style'
  }
})
