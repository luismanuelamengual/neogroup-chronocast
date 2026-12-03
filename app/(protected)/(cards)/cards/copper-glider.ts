import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { summonCard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'copper-glider',
  type: 'ally',
  name: 'Copper Glider',
  text: 'When it enters: summon a Cog Drone. When it dies: summon a Cog Drone.',
  faction: 'clockwork',
  restriction: { sides: ['eclipse'] },
  rarity: 'rare',
  weak: ['wind'],
  price: 500,
  cost: 5,
  tribe: 'skyship',
  keywords: ['flying', 'thorns', 'unique'],
  thorns: 5,
  attack: 5,
  health: 13,
  onEnter(ctx) {
    summonCard(ctx, ctx.owner, 'cog-drone')
  },
  onDeath(ctx) {
    summonCard(ctx, ctx.owner, 'cog-drone')
  },
  ai: { value: 9, tags: ['summon'] },
  art: {
    subject:
      'Copper Glider: a glider built of carbon black with violet circuits, with piston legs, banking through the air, steampunk steam era style'
  }
})
