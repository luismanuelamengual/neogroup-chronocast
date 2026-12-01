import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { summonCard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'decoy-of-the-undercity',
  type: 'trap',
  name: 'Decoy of the Undercity',
  text: 'When the enemy uses an ability: summon a Sabertooth Cub.',
  faction: 'primal',
  restriction: { factions: ['primal'] },
  rarity: 'common',
  price: 60,
  cost: 1,
  speed: 'instant',
  trigger: 'enemyAbility',
  onTrigger(ctx) {
    summonCard(ctx, ctx.owner, 'sabertooth-cub')
  },
  ai: { value: 4, tags: ['trap'] },
  art: {
    subject:
      'Decoy of the Undercity: a straw decoy dummy standing in a misty clearing, crackling with forked lightning, bursting toward the viewer, crimson accents, prehistoric jungle era style'
  }
})
