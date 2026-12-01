import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, damageAlly, isPrey } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'ash-covered-stonethrower',
  type: 'ally',
  name: 'Ash-Covered Stonethrower',
  text: 'At the start of each phase: deal 2 earth damage to every enemy ally that is your Prey.',
  flavor: 'The volcano taught him to throw.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['eclipse'] },
  rarity: 'legendary',
  element: 'fire',
  resist: ['ice'],
  price: 2250,
  cost: 5,
  tribe: 'caveborn',
  attack: 4,
  health: 13,
  onPhaseStart(ctx) {
    for (const unit of alliesOf(ctx, ctx.opponent)) {
      if (isPrey(ctx, unit)) {
        damageAlly(ctx, unit, 2, 'earth')
      }
    }
  },
  ai: { value: 4 },
  art: {
    subject:
      'Ash-Covered Stonethrower: an athletic young man with deep brown skin, honey blond hair slicked back, heavy stubble and war paint stripes, wearing feathers tied in the hair, dressed in a feathered cape, winding up a sling, with a fierce scowl, turquoise accents, prehistoric jungle era style'
  }
})
