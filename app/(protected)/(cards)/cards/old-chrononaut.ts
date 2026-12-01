import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, gainChronos } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'old-chrononaut',
  type: 'ally',
  name: 'Old Chrononaut',
  text: 'When it enters: if you have fewer allies than the enemy, you gain 2 Chronos this phase.',
  flavor: 'She remembers tomorrow better than yesterday.',
  faction: 'neutral',
  restriction: {},
  rarity: 'uncommon',
  price: 160,
  cost: 4,
  attack: 5,
  health: 6,
  onEnter(ctx) {
    if (alliesOf(ctx, ctx.owner).length < alliesOf(ctx, ctx.opponent).length) {
      gainChronos(ctx, ctx.owner, 2)
    }
  },
  ai: { value: 3, tags: ['ramp'] },
  art: {
    subject:
      'Old Chrononaut: a stocky young elf woman with deep brown skin, ash brown hair in thick dreadlocks and a dusting of freckles, wearing a beaded headband, dressed in a pirate greatcoat with clock-face buttons, adjusting a brass time compass on the wrist, with a serene smile, amber accents, time rift wanderer style'
  }
})
