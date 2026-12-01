import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageRandomAlly, gainEnergy } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'thunderhead-of-dawn',
  type: 'ally',
  name: 'Thunderhead of the Void',
  text: 'When it enters: deal 4 lightning damage to a random enemy ally and your hero gains 1 energy.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'rare',
  element: 'lightning',
  resist: ['lightning'],
  weak: ['earth'],
  price: 540,
  cost: 5,
  tribe: 'elemental',
  attack: 6,
  health: 11,
  onEnter(ctx) {
    damageRandomAlly(ctx, ctx.opponent, 4)
    gainEnergy(ctx, ctx.owner, 1)
  },
  ai: { value: 5, tags: ['ramp', 'removal'] },
  art: {
    subject:
      'Thunderhead of the Void: an elemental thunderhead with a serpent-like coil made of mossy green and grey stone, pawing the ground, time rift wanderer style'
  }
})
