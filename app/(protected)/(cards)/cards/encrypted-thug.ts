import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, damageRandomAlly, isTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'encrypted-thug',
  type: 'ally',
  name: 'Encrypted Thug',
  text: 'When another Enforcer of yours enters: deal 2 damage to a random enemy ally. Its ability is paid with energy (⚡).',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['dawn'] },
  rarity: 'common',
  price: 40,
  cost: 4,
  tribe: 'enforcer',
  keywords: ['ranged'],
  attack: 2,
  health: 2,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'enforcer')) {
      damageRandomAlly(ctx, ctx.opponent, 2)
    }
  },
  ability: {
    name: 'Zap',
    text: 'Deal 3 lightning damage to an enemy slot.',
    cost: 2,
    resource: 'energy',
    targets: ['enemySlot'],
    activate(ctx) {
      damage(ctx, ctx.targets[0], 3, 'lightning')
    },
    ai: { tags: [] }
  },
  ai: { value: 2, tags: ['aggro', 'tribe'] },
  art: {
    subject:
      'Encrypted Thug: an athletic young android woman with a smooth metal scalp and war paint stripes, wearing a tinted visor, dressed in a samurai-styled carbon armor, cracking brass knuckles, with wide-eyed wonder, rose pink accents, neon cyberpunk future style'
  }
})
