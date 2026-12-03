import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesToDeck, gainEnergy, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'obelisk-of-the-grave',
  type: 'artifact',
  name: 'Obelisk of the Grave',
  text: 'Its ability is paid with energy (⚡). When an ally of yours dies: your hero gains 1 energy. (4 uses)',
  faction: 'void',
  restriction: { factions: ['void', 'bronze'] },
  rarity: 'common',
  price: 50,
  cost: 2,
  charges: 4,
  onOwnAllyDeath(ctx) {
    gainEnergy(ctx, ctx.owner, 1)
    spendCharge(ctx)
  },
  ability: {
    name: 'Return',
    text: 'Shuffle the last ally of your discard pile into your deck.',
    cost: 1,
    resource: 'energy',
    activate(ctx) {
      alliesToDeck(ctx, ctx.owner, 1, 'shuffle')
    },
    ai: { tags: ['revive'] }
  },
  ai: { value: 3, tags: ['defense'] },
  art: {
    subject:
      'Obelisk of the Grave: an ancient obelisk made of polished bronze with engraved spirals, standing among ancient trees, diagonal dynamic composition, indigo accents, dark end-of-time void style'
  }
})
