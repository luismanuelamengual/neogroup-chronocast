import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekTribe, stunAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'wind-up-tin-sentry',
  type: 'ally',
  name: 'Wind-Up Tin Sentry',
  text: 'When it enters: put the first Automaton of your deck on top of it. Its ability is paid with energy (⚡).',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'], sides: ['eclipse'] },
  rarity: 'common',
  resist: ['acid'],
  weak: ['lightning'],
  price: 60,
  cost: 4,
  tribe: 'automaton',
  keywords: ['shield'],
  attack: 3,
  health: 5,
  onEnter(ctx) {
    seekTribe(ctx, ctx.owner, 'automaton', 'top')
  },
  ability: {
    name: 'Discharge',
    text: 'Stun an enemy ally.',
    cost: 2,
    resource: 'energy',
    targets: ['enemyAlly'],
    activate(ctx) {
      stunAt(ctx, ctx.targets[0])
    },
    ai: { tags: ['control'] }
  },
  ai: { value: 5, tags: ['tribe'] },
  art: {
    subject:
      'Wind-Up Tin Sentry: a sentry built of polished brass with ruby lenses, with tank treads, skidding into position, steampunk steam era style'
  }
})
