import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'hatchet-of-dawn',
  type: 'weapon',
  subtype: 'axe',
  name: 'Hatchet of Dawn',
  text: 'When your hero attacks with it: your allies heal 1.',
  flavor: 'It chops through the last shadows of night.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'common',
  element: 'light',
  price: 40,
  cost: 2,
  attack: 2,
  durability: 2,
  onAttack(ctx) {
    healAllAllies(ctx, ctx.owner, 1)
  },
  ai: { value: 1 },
  art: {
    subject:
      'Hatchet of Dawn: a single hatchet made of carved obsidian, radiating golden holy light, floating above a marble pedestal, swirling around the center, amber accents, time rift wanderer style'
  }
})
