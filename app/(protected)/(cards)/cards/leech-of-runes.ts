import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { healAllAllies, isHost } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'leech-of-runes',
  type: 'attachment',
  subtype: 'curse',
  name: 'Leech of Runes',
  text: 'Attach to an enemy ally: each time it takes damage, your allies heal 1.',
  flavor: 'It feeds on magic, one rune at a time.',
  faction: 'void',
  restriction: { factions: ['void', 'arcane'] },
  rarity: 'common',
  price: 50,
  cost: 1,
  targets: ['enemyAlly'],
  modifyDamage(ctx, target, amount) {
    if (amount > 0 && isHost(ctx, target)) {
      healAllAllies(ctx, ctx.owner, 1)
    }

    return amount
  },
  ai: { value: 2, tags: ['removal'] },
  art: {
    subject:
      'Leech of Runes: an enchanted leech made of copper with green patina, on a pile of old coins, framed by drifting embers, gold accents, dark end-of-time void style'
  }
})
