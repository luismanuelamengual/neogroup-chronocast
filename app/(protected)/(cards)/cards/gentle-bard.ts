import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffThisPhaseAt, healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'gentle-bard',
  type: 'ally',
  name: 'Gentle Bard',
  text: 'At the end of each phase: your allies heal 2.',
  flavor: 'Her songs mend what swords cannot.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'rare',
  price: 340,
  cost: 5,
  attack: 5,
  health: 6,
  onPhaseEnd(ctx) {
    healAllAllies(ctx, ctx.owner, 2)
  },
  ability: {
    name: 'War Song',
    text: 'An ally of yours gains +2 attack this phase.',
    cost: 0,
    targets: ['friendlyAlly'],
    activate(ctx) {
      buffThisPhaseAt(ctx, ctx.targets[0], 2)
    },
    ai: { tags: ['buff'] }
  },
  ai: { value: 3, tags: ['defense'] },
  art: {
    subject:
      'Gentle Bard: a plump young dwarf woman with freckled fair skin, blue-black hair in short curls and a monocle, wearing a turban, dressed in a Victorian waistcoat with a samurai sash, playing a strange lute, with a confident smirk, scarlet accents, mystic healer style'
  }
})
