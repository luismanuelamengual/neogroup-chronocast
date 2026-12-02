import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { repairArmor } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'stone-golem-of-dawn',
  type: 'ally',
  name: 'Stone Golem of Dusk',
  text: 'When it enters: your armor gains +2 durability.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  element: 'earth',
  resist: ['earth'],
  weak: ['wind'],
  price: 60,
  cost: 3,
  tribe: 'elemental',
  attack: 3,
  health: 5,
  onEnter(ctx) {
    repairArmor(ctx, ctx.owner, 2)
  },
  ai: { value: 3, tags: ['ramp'] },
  art: {
    subject:
      'Stone Golem of Dusk: an elemental golem with a hulking humanoid shape made of silver wind streams, charging head-on, time rift wanderer style'
  }
})
