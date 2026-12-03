import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'phalanx-of-the-legion',
  type: 'ally',
  name: 'Phalanx of the Legion',
  text: 'When it enters: your other Legionnaires gain +1 attack and +2 health.',
  flavor: "The legion's spine, the enemy's wall.",
  faction: 'bronze',
  restriction: { factions: ['bronze'], sides: ['dawn'] },
  rarity: 'epic',
  price: 1000,
  cost: 6,
  tribe: 'legionnaire',
  keywords: ['guardian', 'retaliate'],
  attack: 6,
  health: 13,
  onEnter(ctx) {
    buffTribe(ctx, ctx.owner, 'legionnaire', 1, 2, true)
  },
  ai: { value: 7, tags: ['buff', 'defense', 'tribe'] },
  art: {
    subject:
      'Phalanx of the Legion: an athletic young man with olive skin, charcoal grey hair with a side-swept fringe, a forked beard and a bandaged forehead, wearing a plain bronze helm, dressed in a bronze muscle cuirass and red cape, locking a tall round shield, with a fierce scowl, emerald accents, ancient bronze-age empire style'
  }
})
