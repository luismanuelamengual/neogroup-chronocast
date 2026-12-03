import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seek, seekType } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'old-cartographer',
  type: 'ally',
  name: 'Old Cartographer',
  text: 'When it dies: put the first ally of your deck on top of it. Its ability is paid with energy (⚡).',
  flavor: 'He drew the Rift before it opened.',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  price: 60,
  cost: 3,
  attack: 4,
  health: 4,
  onDeath(ctx) {
    seekType(ctx, ctx.owner, 'ally', 'top')
  },
  ability: {
    name: 'Map',
    text: 'Draw the first ally of your deck.',
    cost: 2,
    resource: 'energy',
    activate(ctx) {
      seek(ctx, ctx.owner, (card) => card.type === 'ally')
    },
    ai: { tags: ['draw'] }
  },
  ai: { value: 4, tags: ['summon'] },
  art: {
    subject:
      'Old Cartographer: a plump adult catfolk man with platinum blond hair long and straight, a forked beard and a gap-toothed grin, dressed in a monk robe with a futuristic utility belt, unrolling a living map of shifting lands, with grim determination, emerald accents, time rift wanderer style'
  }
})
