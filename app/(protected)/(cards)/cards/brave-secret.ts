import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { gainEnergy, stealRandomFromHand } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'brave-secret',
  type: 'ability',
  subtype: 'program',
  name: 'Brave Secret',
  text: "Take a random card from the rival's hand. Your hero gains 2 energy.",
  flavor: 'Courage is easier when nobody knows.',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['eclipse'] },
  rarity: 'rare',
  price: 350,
  cost: 3,
  onPlay(ctx) {
    stealRandomFromHand(ctx)
    gainEnergy(ctx, ctx.owner, 2)
  },
  ai: { value: 5, tags: ['control', 'energy'] },
  art: {
    subject:
      'Brave Secret: a sealed envelope with a glowing wax seal, half hidden in shadow, against a starry sky, framed by drifting embers, cobalt blue accents, warrior style'
  }
})
