import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'swift-stonethrower',
  type: 'ally',
  name: 'Swift Stonethrower',
  text: 'Grow (⌛2): it gains +2 attack and +2 health.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['dawn'] },
  rarity: 'epic',
  resist: ['ice'],
  price: 1400,
  cost: 5,
  tribe: 'caveborn',
  attack: 7,
  health: 13,
  ability: {
    name: 'Grow',
    text: 'It gains +2 attack and +2 health.',
    cost: 2,
    activate(ctx) {
      buffSelf(ctx, 2, 2)
    },
    ai: { tags: ['buff'] }
  },
  ai: { value: 7, tags: ['buff'] },
  art: {
    subject:
      'Swift Stonethrower: a plump middle-aged neanderthal woman with umber skin, platinum blond hair in a high ponytail and a crooked broken nose, wearing a bone headdress, dressed in a mammoth-fur cloak, winding up a sling, with a booming laugh, amber accents, prehistoric jungle era style'
  }
})
