import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageAllAllies, draw } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'archmage-of-the-final-hour',
  type: 'ally',
  name: 'Archmage of the Final Hour',
  text: 'When it enters: deal 4 arcane damage to every enemy ally and draw a card.',
  flavor: 'She has read every spell ever written. Tonight she writes the last one.',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['eclipse'] },
  rarity: 'mythic',
  element: 'arcane',
  price: 4400,
  cost: 7,
  tribe: 'magus',
  attack: 12,
  health: 14,
  onEnter(ctx) {
    damageAllAllies(ctx, ctx.opponent, 4, 'arcane')
    draw(ctx, ctx.owner, 1)
  },
  ai: { value: 7, tags: ['removal'] },
  art: {
    subject:
      'Archmage of the Final Hour: an elderly sorceress with silver braids and a starry violet robe, an hourglass of runes orbiting her raised hands in a ruined tower library, medieval magic order style'
  }
})
