import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'gentle-bard',
  type: 'ally',
  name: 'Gentle Bard',
  text: 'At the end of each phase: your allies heal 2.',
  flavor: 'His songs mend what swords cannot.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'common',
  price: 55,
  cost: 3,
  attack: 5,
  health: 8,
  onPhaseEnd(ctx) {
    healAllAllies(ctx, ctx.owner, 2)
  },
  ai: { value: 3, tags: ['defense'] },
  art: {
    subject:
      'Gentle Bard: a plump young dwarf woman with freckled fair skin, blue-black hair in short curls and a monocle, wearing a turban, dressed in a Victorian waistcoat with a samurai sash, playing a strange lute, with a confident smirk, scarlet accents, mystic healer style'
  }
})
