import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'blessed-halo',
  type: 'armor',
  subtype: 'helm',
  name: 'Blessed Halo',
  text: 'When it is equipped: your allies gain +1 health.',
  flavor: 'Heavier than it looks, lighter than it feels.',
  faction: 'bronze',
  restriction: { factions: ['bronze'], sides: ['dawn'] },
  rarity: 'uncommon',
  price: 140,
  cost: 3,
  armor: 2,
  durability: 3,
  onPlay(ctx) {
    buffAllies(ctx, ctx.owner, 0, 1)
  },
  ai: { value: 2 },
  art: {
    subject:
      'Blessed Halo: a single halo made of crystal and silver filigree, on a workbench with tools, dramatic backlight, indigo accents, mystic healer style'
  }
})
