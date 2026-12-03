import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesToDeck, gainChronos } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'carrion-feaster',
  type: 'ally',
  name: 'Carrion Feaster',
  text: 'When an enemy ally dies: you gain 1 Chronos this phase.',
  faction: 'void',
  restriction: { factions: ['void'] },
  rarity: 'uncommon',
  price: 160,
  cost: 4,
  tribe: 'horror',
  attack: 3,
  health: 8,
  onEnemyAllyDeath(ctx) {
    gainChronos(ctx, ctx.owner, 1)
  },
  ability: {
    name: 'Carrion',
    text: 'Shuffle the last ally of your discard pile into your deck.',
    cost: 2,
    activate(ctx) {
      alliesToDeck(ctx, ctx.owner, 1, 'shuffle')
    },
    ai: { tags: ['revive'] }
  },
  ai: { value: 3 },
  art: {
    subject:
      'Carrion Feaster: a hunched eyeless horror with a long tongue feeding on a fallen corpse, full body, rot green accents, dark end-of-time void style'
  }
})
