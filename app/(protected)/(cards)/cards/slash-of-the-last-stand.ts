import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'slash-of-the-last-stand',
  type: 'ability',
  subtype: 'tactic',
  name: 'Slash of the Last Stand',
  text: 'Deal 6 damage to an enemy slot, or 9 if your hero has a weapon.',
  flavor: 'One more swing. Always one more.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  price: 50,
  cost: 2,
  targets: ['enemySlot'],
  onPlay(ctx) {
    damage(ctx, ctx.targets[0], ctx.engine.player(ctx.owner).hero.weapon ? 9 : 6)
  },
  ai: { value: 2, tags: ['removal'] },
  art: {
    subject:
      'Slash of the Last Stand: a glowing crescent slash cutting through the air, in a snowy pass, seen from above, amber accents, warrior style'
  }
})
