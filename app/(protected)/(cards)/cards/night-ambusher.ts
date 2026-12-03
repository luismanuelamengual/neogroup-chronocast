import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { stunAt, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'night-ambusher',
  type: 'ally',
  name: 'Night Ambusher',
  text: 'Its attacks against a damaged ally deal 3 more damage. Its ability is paid with energy (⚡).',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'rare',
  price: 420,
  cost: 6,
  tribe: 'netrunner',
  keywords: ['stealth'],
  attack: 6,
  health: 4,
  attackBonus(ctx, attacker, target) {
    const prey = unitAt(ctx, target)

    return unitAt(ctx, attacker)?.uid === ctx.self.uid && !!prey && prey.health < prey.maxHealth ? 3 : 0
  },
  ability: {
    name: 'Low Blow',
    text: 'Stun an enemy ally.',
    cost: 2,
    resource: 'energy',
    targets: ['enemyAlly'],
    activate(ctx) {
      stunAt(ctx, ctx.targets[0])
    },
    ai: { tags: ['control'] }
  },
  ai: { value: 3 },
  art: {
    subject:
      'Night Ambusher: a masked ambusher dropping from a rooftop onto a wounded guard, twin knives catching moonlight, dark ritual mood'
  }
})
