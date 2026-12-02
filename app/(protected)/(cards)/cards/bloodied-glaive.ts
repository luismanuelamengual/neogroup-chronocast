import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageEnemyHero, discardSize } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'bloodied-glaive',
  type: 'weapon',
  subtype: 'scythe',
  name: 'Bloodied Glaive',
  text: 'When your hero attacks with it: if your discard pile has 10 or more cards, deal 2 shadow damage to the enemy hero.',
  flavor: 'Cleaned once. Never again.',
  faction: 'void',
  restriction: { sides: ['dawn'] },
  rarity: 'common',
  price: 50,
  cost: 2,
  attack: 4,
  durability: 2,
  onAttack(ctx) {
    if (discardSize(ctx, ctx.owner) >= 10) {
      damageEnemyHero(ctx, 2, 'shadow')
    }
  },
  ai: { value: 2 },
  art: {
    subject:
      'Bloodied Glaive: a single glaive made of copper with green patina, in a beam of light from above, close-up filling the frame, violet accents, warrior style'
  }
})
