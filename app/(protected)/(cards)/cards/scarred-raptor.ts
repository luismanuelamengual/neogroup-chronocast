import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { markPrey, markPreyAlly, randomAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'scarred-raptor',
  type: 'ally',
  name: 'Scarred Raptor',
  text: 'When it dies: a random enemy ally becomes your Prey.',
  flavor: 'Every scar taught it a new trick.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['eclipse'] },
  rarity: 'common',
  weak: ['ice'],
  price: 50,
  cost: 1,
  tribe: 'saurian',
  attack: 1,
  health: 2,
  onDeath(ctx) {
    const prey = randomAlly(ctx, ctx.opponent)

    if (prey) {
      markPreyAlly(ctx, prey)
    }
  },
  ability: {
    name: 'Stalk',
    text: 'An enemy ally becomes your Prey.',
    cost: 3,
    targets: ['enemyAlly'],
    activate(ctx) {
      markPrey(ctx, ctx.targets[0])
    },
    ai: { tags: [] }
  },
  ai: { value: 2 },
  art: {
    subject:
      'Scarred Raptor: a raptor with a violet hide with silver spots and a crest of quills, pawing the ground, scarlet accents, prehistoric jungle era style'
  }
})
