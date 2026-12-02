import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'talos-of-the-laurel',
  type: 'ally',
  name: 'Talos of the Laurel',
  text: 'When it enters: your other Colossi gain +1 attack and +1 health.',
  faction: 'bronze',
  restriction: { factions: ['bronze'], sides: ['eclipse'] },
  rarity: 'common',
  resist: ['earth'],
  weak: ['acid'],
  price: 40,
  cost: 3,
  tribe: 'colossus',
  keywords: ['shield'],
  attack: 2,
  health: 3,
  onEnter(ctx) {
    buffTribe(ctx, ctx.owner, 'colossus', 1, 1, true)
  },
  ai: { value: 2, tags: ['aggro', 'buff', 'tribe'] },
  art: {
    subject:
      'Talos of the Laurel: a talos with bronze-tinted skin and a red war banner tied to it, pawing the ground, emerald accents, ancient bronze-age empire style'
  }
})
