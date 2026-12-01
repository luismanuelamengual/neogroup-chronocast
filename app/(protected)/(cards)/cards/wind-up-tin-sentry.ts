import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'wind-up-tin-sentry',
  type: 'ally',
  name: 'Wind-Up Tin Sentry',
  text: 'When it enters: put the first Automaton of your deck on top of it.',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'], sides: ['eclipse'] },
  rarity: 'common',
  resist: ['acid'],
  weak: ['lightning'],
  price: 60,
  cost: 4,
  tribe: 'automaton',
  keywords: ['shield'],
  attack: 6,
  health: 7,
  onEnter(ctx) {
    seekTribe(ctx, ctx.owner, 'automaton', 'top')
  },
  ai: { value: 5, tags: ['tribe'] },
  art: {
    subject:
      'Wind-Up Tin Sentry: a sentry built of polished brass with ruby lenses, with tank treads, skidding into position, steampunk steam era style'
  }
})
