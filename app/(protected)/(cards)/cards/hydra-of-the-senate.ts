import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { summonCard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'hydra-of-the-senate',
  type: 'ally',
  name: 'Hydra of the Senate',
  text: 'When it dies: summon 2 Hoplite Conscripts.',
  faction: 'bronze',
  restriction: { factions: ['bronze'], sides: ['eclipse'] },
  rarity: 'uncommon',
  resist: ['earth'],
  weak: ['acid'],
  price: 160,
  cost: 4,
  tribe: 'colossus',
  keywords: ['ranged'],
  attack: 3,
  health: 7,
  onDeath(ctx) {
    summonCard(ctx, ctx.owner, 'hoplite-conscript')
    summonCard(ctx, ctx.owner, 'hoplite-conscript')
  },
  ability: {
    name: 'To Arms',
    text: 'Summon a Hoplite Conscript.',
    cost: 3,
    activate(ctx) {
      summonCard(ctx, ctx.owner, 'hoplite-conscript')
    },
    ai: { tags: ['summon'] }
  },
  ai: { value: 3, tags: ['defense'] },
  art: {
    subject:
      'Hydra of the Senate: a hydra with red clay skin and glowing golden eyes, turning its head toward the viewer, cobalt blue accents, ancient bronze-age empire style'
  }
})
