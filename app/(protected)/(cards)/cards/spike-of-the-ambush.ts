import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, tribeAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'spike-of-the-ambush',
  type: 'ability',
  subtype: 'program',
  name: 'Spike of the Ambush',
  text: 'Deal 3 damage to an enemy slot, +2 for each Cyborg of yours.',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['eclipse'] },
  rarity: 'rare',
  price: 300,
  cost: 3,
  targets: ['enemySlot'],
  onPlay(ctx) {
    damage(ctx, ctx.targets[0], 3 + 2 * tribeAllies(ctx, ctx.owner, 'cyborg').length)
  },
  ai: { value: 3, tags: ['removal', 'tribe'] },
  art: {
    subject:
      'Spike of the Ambush: a giant jagged spike bursting up from cracked ground, over a desert of red dunes, diagonal dynamic composition, tangerine accents, hunter style'
  }
})
