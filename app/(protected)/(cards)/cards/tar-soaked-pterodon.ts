import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, burn, isTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'tar-soaked-pterodon',
  type: 'ally',
  name: 'Tar-Soaked Pterodon',
  text: 'When another Saurian of yours enters: it gains +1 attack and +1 health. When it attacks: it burns its target (2).',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['eclipse'] },
  rarity: 'exotic',
  element: 'acid',
  weak: ['ice'],
  price: 3240,
  cost: 6,
  tribe: 'saurian',
  attack: 5,
  health: 10,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'saurian')) {
      buff(ctx, ally, 1, 1)
    }
  },
  onAttack(ctx, target) {
    burn(ctx, target, 2)
  },
  ai: { value: 5, tags: ['aggro', 'tribe'] },
  art: {
    subject:
      'Tar-Soaked Pterodon: a pterodon with a snow-white hide with grey dapples and a horned nose, mid-stride, tangerine accents, prehistoric jungle era style'
  }
})
