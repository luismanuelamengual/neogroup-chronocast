import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { gainEnergy, healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'weary-merchant',
  type: 'ally',
  name: 'Weary Merchant',
  text: 'When it dies: your hero gains 2 energy and your allies heal 2.',
  flavor: 'She has sold everything except her rest.',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  price: 180,
  cost: 4,
  attack: 6,
  health: 8,
  onDeath(ctx) {
    gainEnergy(ctx, ctx.owner, 2)
    healAllAllies(ctx, ctx.owner, 2)
  },
  ai: { value: 4, tags: ['energy'] },
  art: {
    subject:
      'Weary Merchant: a towering adult woman with freckled fair skin, blue-black hair in a high ponytail and war paint stripes, wearing a straw hat, dressed in a monk robe with a futuristic utility belt, balancing a scale heaped with glowing trinkets, with wide-eyed wonder, ivory accents, time rift wanderer style'
  }
})
