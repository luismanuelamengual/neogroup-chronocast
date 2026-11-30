import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healHero, stealRandomFromHand } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'brave-secret',
  type: 'ability',
  subtype: 'program',
  name: 'Brave Secret',
  text: "Take a random card from the rival's hand. Your hero heals 5.",
  flavor: 'Courage is easier when nobody knows.',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['dawn'] },
  rarity: 'legendary',
  price: 2160,
  cost: 3,
  onPlay(ctx) {
    stealRandomFromHand(ctx)
    healHero(ctx, 5)
  },
  ai: { value: 5, tags: ['control', 'heal'] },
  art: {
    subject:
      'Brave Secret: a sealed envelope with a glowing wax seal, half hidden in shadow, against a starry sky, framed by drifting embers, cobalt blue accents, warrior style'
  }
})
