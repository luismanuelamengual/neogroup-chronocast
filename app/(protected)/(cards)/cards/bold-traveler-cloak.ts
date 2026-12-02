import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { repairArmor } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'bold-traveler-cloak',
  type: 'armor',
  subtype: 'leather',
  name: 'Bold Traveler Cloak',
  text: 'When a trap of yours goes off: your armor gains +2 durability.',
  flavor: 'It has seen every era and complained in each one.',
  faction: 'primal',
  restriction: { sides: ['dawn'] },
  rarity: 'rare',
  price: 480,
  cost: 3,
  armor: 3,
  durability: 4,
  onTrapTriggered(ctx) {
    repairArmor(ctx, ctx.owner, 2)
  },
  ai: { value: 5 },
  art: {
    subject:
      'Bold Traveler Cloak: a single cloak made of chrome with neon light strips, resting on a velvet cloth, bursting toward the viewer, scarlet accents, prehistoric jungle era style'
  }
})
