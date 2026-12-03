import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffTribe, markPrey } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'dire-wolf-of-amber',
  type: 'ally',
  name: 'Dire Wolf of Amber',
  text: 'When it dies: your Beasts gain +1 attack and +1 health.',
  flavor: 'Its fur glows like resin in the sun.',
  faction: 'primal',
  restriction: { factions: ['primal'] },
  rarity: 'common',
  price: 50,
  cost: 3,
  tribe: 'beast',
  attack: 2,
  health: 4,
  onDeath(ctx) {
    buffTribe(ctx, ctx.owner, 'beast', 1, 1)
  },
  ability: {
    name: 'Scent',
    text: 'An enemy ally becomes your Prey.',
    cost: 1,
    targets: ['enemyAlly'],
    activate(ctx) {
      markPrey(ctx, ctx.targets[0])
    },
    ai: { tags: [] }
  },
  ai: { value: 3, tags: ['buff', 'tribe'] },
  art: {
    subject:
      'Dire Wolf of Amber: a wolf with snow-white fur and tribal paint, baring its teeth, magenta accents, prehistoric jungle era style'
  }
})
