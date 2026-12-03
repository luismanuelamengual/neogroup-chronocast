import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { summonCard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'experimental-aeronaut',
  type: 'ally',
  name: 'Experimental Aeronaut',
  text: 'When it enters: summon a Cog Drone.',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'] },
  rarity: 'common',
  weak: ['wind'],
  price: 60,
  cost: 3,
  tribe: 'skyship',
  keywords: ['shield'],
  attack: 1,
  health: 1,
  onEnter(ctx) {
    summonCard(ctx, ctx.owner, 'cog-drone')
  },
  ability: {
    name: 'Assemble',
    text: 'Summon a Cog Drone.',
    cost: 3,
    activate(ctx) {
      summonCard(ctx, ctx.owner, 'cog-drone')
    },
    ai: { tags: ['summon'] }
  },
  ai: { value: 3, tags: ['summon'] },
  art: {
    subject:
      'Experimental Aeronaut: an aeronaut built of gunmetal with orange hazard stripes, with a cracked glass dome, firing steam, steampunk steam era style'
  }
})
