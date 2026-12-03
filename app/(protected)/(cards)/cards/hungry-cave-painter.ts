import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, isTribe, seekTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'hungry-cave-painter',
  type: 'ally',
  name: 'Hungry Cave Painter',
  text: 'When another Caveborn of yours enters: it gains +1 attack and +1 health. Its ability is paid with energy (⚡).',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['dawn'] },
  rarity: 'common',
  resist: ['ice'],
  price: 50,
  cost: 4,
  tribe: 'caveborn',
  keywords: ['cleave'],
  attack: 1,
  health: 3,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'caveborn')) {
      buff(ctx, ally, 1, 1)
    }
  },
  ability: {
    name: 'Cave Painting',
    text: 'Draw the first Caveborn of your deck.',
    cost: 2,
    resource: 'energy',
    activate(ctx) {
      seekTribe(ctx, ctx.owner, 'caveborn')
    },
    ai: { tags: ['draw'] }
  },
  ai: { value: 2, tags: ['buff', 'tribe'] },
  art: {
    subject:
      'Hungry Cave Painter: a wiry adult woman with dark ebony skin, sandy hair in an afro and a burn scar on the jaw, wearing a bone headdress, dressed in a bear-skull headdress and furs, painting glowing handprints on rock, with a confident smirk, emerald accents, prehistoric jungle era style'
  }
})
