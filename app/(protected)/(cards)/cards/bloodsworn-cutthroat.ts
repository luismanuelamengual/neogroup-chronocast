import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, damage, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'bloodsworn-cutthroat',
  type: 'ally',
  name: 'Bloodsworn Cutthroat',
  text: 'When it kills an ally: it gains +2 attack. Its ability is paid with energy (⚡).',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  price: 50,
  cost: 4,
  tribe: 'enforcer',
  keywords: ['stealth'],
  attack: 2,
  health: 2,
  onAttack(ctx, target) {
    const victim = unitAt(ctx, target)

    if (victim) {
      ctx.engine.afterDamage(() => {
        if (!ctx.engine.findUnit(victim.uid)) {
          buffSelf(ctx, 2, 0)
        }
      })
    }
  },
  ability: {
    name: 'Dagger',
    text: 'Deal 3 damage to an enemy slot.',
    cost: 2,
    resource: 'energy',
    targets: ['enemySlot'],
    activate(ctx) {
      damage(ctx, ctx.targets[0], 3)
    },
    ai: { tags: [] }
  },
  ai: { value: 3, tags: ['aggro'] },
  art: {
    subject:
      'Bloodsworn Cutthroat: a lean cutthroat licking a curved dagger dripping red in a moonlit alley, crimson scarf, dark ritual mood'
  }
})
