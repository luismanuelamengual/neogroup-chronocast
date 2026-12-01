import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { consume, damage, gainChronos } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'vorhals-spike',
  type: 'ability',
  subtype: 'ritual',
  name: "Vorhal's Spike",
  text: 'Deal 10 time damage to an enemy slot. Consume 2; if you do, you gain 2 Chronos this phase.',
  faction: 'void',
  restriction: { factions: ['void'] },
  rarity: 'mythic',
  element: 'time',
  price: 4240,
  cost: 5,
  keywords: ['unique'],
  targets: ['enemySlot'],
  onPlay(ctx) {
    damage(ctx, ctx.targets[0], 10)

    if (consume(ctx, 2)) {
      gainChronos(ctx, ctx.owner, 2)
    }
  },
  ai: { value: 5 },
  art: {
    subject:
      "Vorhal's Spike: a giant jagged spike bursting up from cracked ground, surrounded by floating clock hands and glowing sand, against a starry sky, centered and seen from slightly below, amber accents, dark end-of-time void style"
  }
})
