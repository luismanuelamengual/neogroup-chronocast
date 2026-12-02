import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { draw } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'apex-netrunner',
  type: 'ally',
  name: 'Apex Netrunner',
  text: 'When it enters: draw 3 cards.',
  flavor: 'By the time you see her, she already has your files.',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['eclipse'] },
  rarity: 'legendary',
  price: 2400,
  cost: 7,
  tribe: 'netrunner',
  keywords: ['stealth'],
  attack: 11,
  health: 14,
  onEnter(ctx) {
    draw(ctx, ctx.owner, 3)
  },
  ai: { value: 7, tags: ['draw'] },
  art: {
    subject:
      'Apex Netrunner: a young woman with a shaved undercut and glowing data tattoos, wired into a floating holographic console in a rain-soaked neon alley, neon cyberpunk future style'
  }
})
