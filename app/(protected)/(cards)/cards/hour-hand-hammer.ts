import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { gainChronos } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'hour-hand-hammer',
  type: 'weapon',
  subtype: 'tool',
  name: 'Hour-Hand Hammer',
  text: 'When your hero attacks with it: you gain 2 Chronos this phase.',
  flavor: 'Each blow strikes the hour a little sooner.',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'] },
  rarity: 'mythic',
  element: 'time',
  price: 2750,
  cost: 5,
  attack: 2,
  durability: 4,
  onAttack(ctx) {
    gainChronos(ctx, ctx.owner, 2)
  },
  ai: { value: 4 },
  art: {
    subject:
      'Hour-Hand Hammer: a single war hammer whose head is a heavy brass clock case and whose handle is a giant ornate hour hand, glowing golden sand spilling from the cracks of the dial, resting on a workbench, close-up filling the frame, gold accents, steampunk steam era style'
  }
})
