import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { recharge, seek } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'adas-blueprint-vault',
  type: 'artifact',
  name: "Ada's Blueprint Vault",
  text: 'At the start of each phase: your artifacts with uses gain 1 use. Its ability is paid with energy (⚡).',
  faction: 'clockwork',
  restriction: { heroes: ['ada-copperwick'] },
  rarity: 'rare',
  price: 450,
  cost: 3,
  keywords: ['unique'],
  onPhaseStart(ctx) {
    recharge(ctx, 'all', 1)
  },
  ability: {
    name: 'Blueprints',
    text: 'Draw the first artifact of your deck.',
    cost: 3,
    resource: 'energy',
    activate(ctx) {
      seek(ctx, ctx.owner, (card) => card.type === 'artifact')
    },
    ai: { tags: ['draw'] }
  },
  ai: { value: 6 },
  art: {
    subject:
      "Ada's Blueprint Vault: a copper vault door swung open revealing rolled blueprints and glowing schematics, steampunk clockwork era style"
  }
})
