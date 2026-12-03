import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { draw } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'chronicler-of-first-light',
  type: 'ally',
  name: 'Chronicler of First Light',
  text: 'When it dies: you draw 2 cards.',
  flavor: "Her last page is always someone else's first.",
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'uncommon',
  price: 160,
  cost: 4,
  tribe: 'oracle',
  attack: 3,
  health: 5,
  onDeath(ctx) {
    draw(ctx, ctx.owner, 2)
  },
  ai: { value: 3, tags: ['draw'] },
  art: {
    subject:
      'Chronicler of First Light: a serene young oracle woman in white and gold robes holding a glowing open chronicle, its pages scattering into rays of sunrise light, a quill of light floating beside her, golden dawn light, full body, gold accents, mystic healer style'
  }
})
