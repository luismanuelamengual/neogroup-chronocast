import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { repairArmor } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'flickering-stance',
  type: 'ability',
  subtype: 'gadget',
  name: 'Flickering Stance',
  text: 'Your armor gains +2 durability.',
  flavor: 'Here, there, nowhere.',
  faction: 'neutral',
  restriction: {},
  rarity: 'common',
  price: 50,
  cost: 1,
  onPlay(ctx) {
    repairArmor(ctx, ctx.owner, 2)
  },
  ai: { value: 2, tags: ['repair'] },
  art: {
    subject:
      'Flickering Stance: a round shield and crossed spear planted firmly on stone, over burning grassland, close-up filling the frame, tangerine accents, mage style'
  }
})
