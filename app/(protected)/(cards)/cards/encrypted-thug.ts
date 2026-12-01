import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageRandomAlly, isTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'encrypted-thug',
  type: 'ally',
  name: 'Encrypted Thug',
  text: 'When another Enforcer of yours enters: deal 2 damage to a random enemy ally.',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['eclipse'] },
  rarity: 'common',
  price: 40,
  cost: 3,
  tribe: 'enforcer',
  keywords: ['ranged'],
  attack: 3,
  health: 3,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'enforcer')) {
      damageRandomAlly(ctx, ctx.opponent, 2)
    }
  },
  ai: { value: 2, tags: ['aggro', 'tribe'] },
  art: {
    subject:
      'Encrypted Thug: an athletic young android woman with a smooth metal scalp and war paint stripes, wearing a tinted visor, dressed in a samurai-styled carbon armor, cracking brass knuckles, with wide-eyed wonder, rose pink accents, neon cyberpunk future style'
  }
})
