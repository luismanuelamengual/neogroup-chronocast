import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { boostWeapon } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'brave-squire',
  type: 'ally',
  name: 'Brave Squire',
  text: 'When it enters: your weapon gains +2 attack.',
  flavor: 'Too young to know fear, old enough to fight it.',
  faction: 'neutral',
  restriction: {},
  rarity: 'rare',
  price: 500,
  cost: 3,
  attack: 4,
  health: 6,
  onEnter(ctx) {
    boostWeapon(ctx, ctx.owner, 2, 0)
  },
  ai: { value: 6 },
  art: {
    subject:
      'Brave Squire: a lanky elderly goblin woman with salt-and-pepper hair in thick dreadlocks and sharp cheekbones, wearing a tricorn hat, dressed in a pirate greatcoat with clock-face buttons, carrying an oversized shield, with a confident smirk, turquoise accents, warrior style'
  }
})
