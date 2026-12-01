import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { burn, damageAllAllies, randomAlly, slotOf } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'volatile-fortune-teller',
  type: 'ally',
  name: 'Volatile Fortune Teller',
  text: 'When it enters: burn a random enemy ally (3). When it dies: deal 1 fire damage to every enemy ally.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'legendary',
  element: 'fire',
  price: 2240,
  cost: 5,
  attack: 3,
  health: 11,
  onEnter(ctx) {
    const victim = randomAlly(ctx, ctx.opponent)
    const ref = victim && slotOf(ctx, victim)

    if (ref) {
      burn(ctx, ref, 3)
    }
  },
  onDeath(ctx) {
    damageAllAllies(ctx, ctx.opponent, 1)
  },
  ai: { value: 5, tags: ['removal'] },
  art: {
    subject:
      'Volatile Fortune Teller: a muscular young catfolk man with honey blond hair in cornrows, a braided beard and bushy eyebrows, wearing a knotted bandana, dressed in a poncho woven with hourglass patterns, holding a crystal ball swirling with images, with a mischievous wink, emerald accents, mage style'
  }
})
