import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, damageRandomAlly, spellPowerOf } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'arcane-runecarver',
  type: 'ally',
  name: 'Arcane Runecarver',
  text: 'At the start of each phase: deal 1 arcane damage, plus your spell power, to a random enemy ally. Its ability is paid with energy (⚡).',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['dawn'] },
  rarity: 'uncommon',
  element: 'arcane',
  resist: ['arcane'],
  price: 160,
  cost: 5,
  tribe: 'magus',
  attack: 3,
  health: 9,
  onPhaseStart(ctx) {
    damageRandomAlly(ctx, ctx.opponent, 1 + spellPowerOf(ctx, ctx.owner), 'arcane')
  },
  ability: {
    name: 'Rune',
    text: 'Deal 3 arcane damage to an enemy slot.',
    cost: 1,
    resource: 'energy',
    targets: ['enemySlot'],
    activate(ctx) {
      damage(ctx, ctx.targets[0], 3, 'arcane')
    },
    ai: { tags: [] }
  },
  ai: { value: 3, tags: ['aggro'] },
  art: {
    subject:
      'Arcane Runecarver: a broad-shouldered elderly man with ruddy skin, charcoal grey hair long and straight, a forked beard and a beauty mark, wearing a pointed hat, dressed in violet robes with floating rune bands, carving a glowing rune into stone, with calm focus, rose pink accents, medieval magic order style'
  }
})
