import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, damageRandomAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'balloon-scout-of-the-foundry',
  type: 'ally',
  name: 'Balloon Scout of the Foundry',
  text: 'When it enters: deal 7 damage to a random enemy ally. Its ability is paid with energy (⚡).',
  faction: 'clockwork',
  restriction: { sides: ['eclipse'] },
  rarity: 'exotic',
  weak: ['wind'],
  price: 3400,
  cost: 7,
  tribe: 'skyship',
  keywords: ['guardian'],
  attack: 7,
  health: 17,
  ability: {
    name: 'Strike',
    text: 'Deal 8 damage to an enemy slot.',
    cost: 3,
    resource: 'energy',
    targets: ['enemySlot'],
    activate(ctx) {
      damage(ctx, ctx.targets[0], 8)
    }
  },
  onEnter(ctx) {
    damageRandomAlly(ctx, ctx.opponent, 7)
  },
  ai: { value: 7, tags: ['ability', 'removal', 'energy'] },
  art: {
    subject:
      'Balloon Scout of the Foundry: a scout built of black iron with glowing coals, with a cockpit with a tiny pilot, hovering above the ground, steampunk steam era style'
  }
})
