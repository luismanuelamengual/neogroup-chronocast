import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'healing-amulet',
  type: 'armor',
  subtype: 'circlet',
  name: 'Healing Amulet',
  text: 'Spell power +1. At the start of each phase: your allies heal 1.',
  flavor: 'Warm to the touch, even in winter.',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['dawn'] },
  rarity: 'legendary',
  price: 2300,
  cost: 4,
  armor: 4,
  durability: 4,
  onPhaseStart(ctx) {
    healAllAllies(ctx, ctx.owner, 1)
  },
  spellPower: 1,
  ai: { value: 5 },
  art: {
    subject:
      'Healing Amulet: a single amulet made of rusted iron and chains, on a fur rug, framed by drifting embers, indigo accents, mystic healer style'
  }
})
