import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, neighbors } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'blessed-deserter',
  type: 'ally',
  name: 'Blessed Deserter',
  text: 'At the start of each phase: the allies next to it gain +1 health.',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'uncommon',
  element: 'light',
  price: 160,
  cost: 4,
  keywords: ['lifesteal'],
  attack: 3,
  health: 7,
  onPhaseStart(ctx) {
    for (const unit of neighbors(ctx)) {
      buff(ctx, unit, 0, 1)
    }
  },
  ai: { value: 3, tags: ['defense'] },
  art: {
    subject:
      'Blessed Deserter: a willowy elderly woman with light brown skin, salt-and-pepper hair slicked back and an eyepatch, wearing a tricorn hat, dressed in a sailor uniform with bronze greaves, dragging a broken standard, with a booming laugh, magenta accents, mystic healer style'
  }
})
