import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageEnemyHero, damageRandomAlly } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'stalking-fortune-teller',
  type: 'ally',
  name: 'Stalking Fortune Teller',
  text: 'When it enters: deal 3 damage to a random enemy ally. When it attacks: deal 1 damage to the enemy hero.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'uncommon',
  price: 140,
  cost: 3,
  keywords: ['stealth'],
  attack: 2,
  health: 3,
  onEnter(ctx) {
    damageRandomAlly(ctx, ctx.opponent, 3)
  },
  onAttack(ctx) {
    damageEnemyHero(ctx, 1)
  },
  ai: { value: 3, tags: ['aggro', 'removal'] },
  art: {
    subject:
      'Stalking Fortune Teller: a stocky middle-aged lizardfolk woman with pale scales and a bandaged forehead, wearing a fur hat, dressed in a patchwork coat stitched from fabrics of many centuries, holding a crystal ball swirling with images, with a fierce scowl, scarlet accents, hunter style'
  }
})
