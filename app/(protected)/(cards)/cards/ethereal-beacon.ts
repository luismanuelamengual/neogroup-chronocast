import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageRandomAlly, freeze, spellPowerOf, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'ethereal-beacon',
  type: 'artifact',
  name: 'Ethereal Beacon',
  text: 'Its ability is paid with energy (⚡). At the start of each phase: deal 2 arcane damage, plus your spell power, to a random enemy ally. (4 uses)',
  faction: 'arcane',
  restriction: { factions: ['arcane'] },
  rarity: 'rare',
  element: 'arcane',
  price: 300,
  cost: 4,
  charges: 4,
  onPhaseStart(ctx) {
    damageRandomAlly(ctx, ctx.opponent, 2 + spellPowerOf(ctx, ctx.owner))
    spendCharge(ctx)
  },
  ability: {
    name: 'Frost Flash',
    text: 'Freeze an enemy ally.',
    cost: 2,
    resource: 'energy',
    targets: ['enemyAlly'],
    activate(ctx) {
      freeze(ctx, ctx.targets[0])
    },
    ai: { tags: ['control'] }
  },
  ai: { value: 2, tags: ['removal'] },
  art: {
    subject:
      'Ethereal Beacon: an ancient beacon made of chrome with neon light strips, circled by glowing violet runes, standing on a hilltop at dusk, framed by drifting embers, teal accents, mage style'
  }
})
