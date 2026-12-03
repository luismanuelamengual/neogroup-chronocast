import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, summonCard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'slinger-of-the-sun-temple',
  type: 'ally',
  name: 'Slinger of the Sun Temple',
  text: 'When it enters: summon a Hoplite Conscript. Its ability is paid with energy (⚡).',
  flavor: 'He never misses under the sun.',
  faction: 'bronze',
  restriction: { factions: ['bronze'], sides: ['dawn'] },
  rarity: 'common',
  element: 'light',
  price: 60,
  cost: 4,
  tribe: 'legionnaire',
  attack: 2,
  health: 4,
  onEnter(ctx) {
    summonCard(ctx, ctx.owner, 'hoplite-conscript')
  },
  ability: {
    name: 'Sling',
    text: 'Deal 3 light damage to an enemy slot.',
    cost: 2,
    resource: 'energy',
    targets: ['enemySlot'],
    activate(ctx) {
      damage(ctx, ctx.targets[0], 3, 'light')
    },
    ai: { tags: [] }
  },
  ai: { value: 3, tags: ['summon'] },
  art: {
    subject:
      'Slinger of the Sun Temple: a muscular young man with tan skin, platinum blond hair in long braids and heavy golden earrings, wearing a crested helmet, dressed in chain mail with a lion pelt, whirling a leather sling, with grim determination, crimson accents, ancient bronze-age empire style'
  }
})
