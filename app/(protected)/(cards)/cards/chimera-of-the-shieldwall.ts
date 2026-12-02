import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'chimera-of-the-shieldwall',
  type: 'ally',
  name: 'Chimera of the Shieldwall',
  text: 'When it dies: your allies gain +3 health.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'epic',
  resist: ['earth'],
  weak: ['acid'],
  price: 1400,
  cost: 6,
  tribe: 'colossus',
  keywords: ['guardian', 'retaliate'],
  attack: 6,
  health: 14,
  onDeath(ctx) {
    buffAllies(ctx, ctx.owner, 0, 3)
  },
  ai: { value: 7, tags: ['defense', 'buff'] },
  art: {
    subject:
      'Chimera of the Shieldwall: a chimera with a golden hide and laurel leaves tangled in it, pawing the ground, magenta accents, warrior style'
  }
})
