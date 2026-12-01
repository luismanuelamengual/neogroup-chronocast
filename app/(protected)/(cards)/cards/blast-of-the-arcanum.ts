import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'blast-of-the-arcanum',
  type: 'ability',
  subtype: 'spell',
  name: 'Blast of the Arcanum',
  text: 'Deal 9 arcane damage to an enemy slot. If the ally there is frozen, deal 18 instead.',
  flavor: 'The library had a strict silence policy.',
  faction: 'arcane',
  restriction: { factions: ['arcane'] },
  rarity: 'legendary',
  element: 'arcane',
  price: 2160,
  cost: 4,
  targets: ['enemySlot'],
  onPlay(ctx) {
    const unit = unitAt(ctx, ctx.targets[0])

    damage(ctx, ctx.targets[0], unit && ctx.engine.isFrozen(unit) ? 18 : 9)
  },
  ai: { value: 4, tags: ['removal'] },
  art: {
    subject:
      'Blast of the Arcanum: a violent explosion of energy, circled by glowing violet runes, over a desert of red dunes, bursting toward the viewer, ivory accents, mage style'
  }
})
