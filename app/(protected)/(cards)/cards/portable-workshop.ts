import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { seekType, spendCharge, summonCard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'portable-workshop',
  type: 'artifact',
  name: 'Portable Workshop',
  text: 'At the start of each phase: put the first artifact of your deck on top of it. (2 uses)',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'] },
  rarity: 'common',
  price: 50,
  cost: 1,
  charges: 2,
  onPhaseStart(ctx) {
    seekType(ctx, ctx.owner, 'artifact', 'top')
    spendCharge(ctx)
  },
  ability: {
    name: 'Assemble',
    text: 'Summon a Cog Drone. It spends 1 use.',
    cost: 4,
    spendsUse: true,
    activate(ctx) {
      summonCard(ctx, ctx.owner, 'cog-drone')
    },
    ai: { tags: ['summon'] }
  },
  ai: { value: 2 },
  art: {
    subject:
      'Portable Workshop: a brass-bound trunk unfolding into a tiny workshop with drawers of tools, a vise and a miniature boiler, puffing steam, copper and yellow accents, steampunk steam era style'
  }
})
