import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, damageAlly, damageEnemyHero } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'crystal-cockatrice',
  type: 'ally',
  name: 'Crystal Cockatrice',
  text: 'When it enters: deal 2 arcane damage to every frozen enemy ally. At the start of each phase: deal 1 arcane damage to the enemy hero.',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['eclipse'] },
  rarity: 'legendary',
  element: 'arcane',
  resist: ['fire'],
  weak: ['ice'],
  price: 2240,
  cost: 4,
  tribe: 'drake',
  keywords: ['flying', 'shield', 'unique'],
  attack: 6,
  health: 7,
  onPhaseStart(ctx) {
    damageEnemyHero(ctx, 1)
  },
  onEnter(ctx) {
    for (const unit of alliesOf(ctx, ctx.opponent).filter((ally) => ctx.engine.isFrozen(ally))) {
      damageAlly(ctx, unit, 2, 'arcane')
    }
  },
  ai: { value: 6, tags: ['aggro'] },
  art: {
    subject:
      'Crystal Cockatrice: a cockatrice with crimson scales and a forked tail, roaring with jaws wide open, amber accents, medieval magic order style'
  }
})
