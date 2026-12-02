import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAt, seekTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'tireless-zeppelin',
  type: 'ally',
  name: 'Tireless Zeppelin',
  text: 'When it enters: put the first Skyship of your deck on top of it. Its ability is paid with energy (⚡).',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'] },
  rarity: 'common',
  weak: ['wind'],
  price: 50,
  cost: 5,
  tribe: 'skyship',
  keywords: ['flying', 'thorns'],
  thorns: 3,
  attack: 3,
  health: 5,
  ability: {
    name: 'Inspire',
    text: 'An ally of yours gains +1 attack and +2 health.',
    cost: 2,
    resource: 'energy',
    targets: ['friendlyAlly'],
    activate(ctx) {
      buffAt(ctx, ctx.targets[0], 1, 2)
    }
  },
  onEnter(ctx) {
    seekTribe(ctx, ctx.owner, 'skyship', 'top')
  },
  ai: { value: 3, tags: ['ability', 'energy', 'tribe'] },
  art: {
    subject:
      'Tireless Zeppelin: a zeppelin built of carbon black with violet circuits, with a cracked glass dome, raising a mechanical arm, steampunk steam era style'
  }
})
