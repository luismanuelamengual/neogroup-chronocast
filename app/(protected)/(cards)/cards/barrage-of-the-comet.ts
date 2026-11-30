import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, spellPowerOf } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'barrage-of-the-comet',
  type: 'ability',
  subtype: 'spell',
  name: 'Barrage of the Comet',
  text: 'Deal 5 arcane damage to an enemy slot, +2 if you have spell power.',
  flavor: 'Wishes on falling stars rarely end like this.',
  faction: 'arcane',
  restriction: { factions: ['arcane'] },
  rarity: 'common',
  element: 'arcane',
  price: 55,
  cost: 3,
  targets: ['enemySlot'],
  onPlay(ctx) {
    damage(ctx, ctx.targets[0], spellPowerOf(ctx, ctx.owner) > 0 ? 7 : 5, 'arcane')
  },
  ai: { value: 3, tags: ['removal'] },
  art: {
    subject:
      'Barrage of the Comet: a dense volley of projectiles raining down, circled by glowing violet runes, in a misty valley, dramatic backlight, indigo accents, mage style'
  }
})
