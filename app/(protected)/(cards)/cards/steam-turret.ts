import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, damage, damageAlly, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'steam-turret',
  type: 'artifact',
  name: 'Steam Turret',
  text: 'Its ability is paid with energy (⚡). At the start of each phase: deal 2 damage to the enemy ally with the most attack. (4 uses)',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'] },
  rarity: 'rare',
  price: 420,
  cost: 4,
  charges: 4,
  onPhaseStart(ctx) {
    const [strongest] = alliesOf(ctx, ctx.opponent).sort(
      (one, other) => ctx.engine.attackOf(other) - ctx.engine.attackOf(one)
    )

    if (strongest) {
      damageAlly(ctx, strongest, 2)
      spendCharge(ctx)
    }
  },
  ability: {
    name: 'Shot',
    text: 'Deal 4 damage to an enemy slot. It spends 1 use.',
    cost: 3,
    resource: 'energy',
    targets: ['enemySlot'],
    spendsUse: true,
    activate(ctx) {
      damage(ctx, ctx.targets[0], 4)
    },
    ai: { tags: [] }
  },
  ai: { value: 3, tags: ['removal'] },
  art: {
    subject:
      'Steam Turret: a riveted copper turret with a twin barrel puffing steam, mounted on a brick wall, steampunk clockwork era style'
  }
})
