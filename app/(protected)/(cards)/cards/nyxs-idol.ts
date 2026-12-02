import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { alliesOf, damageAlly, healAllAllies, isCursed } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'nyxs-idol',
  type: 'artifact',
  name: "Nyx's Idol",
  text: 'At the start of each phase: your allies heal 2 and each enemy ally with a curse takes 1 shadow damage.',
  faction: 'void',
  restriction: { heroes: ['nyx-hollowsong'] },
  rarity: 'legendary',
  price: 2160,
  cost: 4,
  keywords: ['unique'],
  onPhaseStart(ctx) {
    healAllAllies(ctx, ctx.owner, 2)

    for (const unit of alliesOf(ctx, ctx.opponent).filter((enemy) => isCursed(enemy))) {
      damageAlly(ctx, unit, 1, 'shadow')
    }
  },
  ai: { value: 5 },
  art: {
    subject:
      "Nyx's Idol: an ancient idol made of gilded marble, standing in a misty clearing, close-up filling the frame, tangerine accents, dark end-of-time void style"
  }
})
