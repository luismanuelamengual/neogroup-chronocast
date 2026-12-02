import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffAllies, healAllAllies } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'matriarch-of-the-last-herd',
  type: 'ally',
  name: 'Matriarch of the Last Herd',
  text: 'When it enters: your other allies gain +1 attack and +2 health. Your allies heal 3.',
  flavor: 'Where she walks, the herd follows. Where the herd walks, nothing stands.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['dawn'] },
  rarity: 'legendary',
  price: 2400,
  cost: 7,
  tribe: 'beast',
  keywords: ['guardian'],
  attack: 6,
  health: 18,
  onEnter(ctx) {
    buffAllies(ctx, ctx.owner, 1, 2, true)
    healAllAllies(ctx, ctx.owner, 3)
  },
  ai: { value: 7, tags: ['buff'] },
  art: {
    subject:
      'Matriarch of the Last Herd: a colossal giant ground sloth matriarch with long curved claws and shaggy moss-covered fur, rearing up on its hind legs in front of its herd in a misty prehistoric valley, prehistoric jungle era style'
  }
})
