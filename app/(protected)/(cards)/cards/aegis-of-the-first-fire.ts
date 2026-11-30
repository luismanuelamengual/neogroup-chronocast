import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { repairWeapon } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'aegis-of-the-first-fire',
  type: 'ability',
  subtype: 'instinct',
  name: 'Aegis of the First Fire',
  text: 'Your weapon gains +3 durability.',
  flavor: 'The first fire still protects its children.',
  faction: 'primal',
  restriction: { factions: ['primal'] },
  rarity: 'uncommon',
  price: 160,
  cost: 2,
  onPlay(ctx) {
    repairWeapon(ctx, ctx.owner, 3)
  },
  ai: { value: 3, tags: ['repair'] },
  art: {
    subject:
      'Aegis of the First Fire: a radiant dome-shaped magical barrier, in a dark forest clearing, diagonal dynamic composition, indigo accents, prehistoric jungle era style'
  }
})
