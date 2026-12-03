import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { drainEnergy, grantKeyword, isTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'infiltrator-of-midnight',
  type: 'ally',
  name: 'Infiltrator of Midnight',
  text: 'When another Netrunner of yours enters: it gains Quick.',
  faction: 'neon',
  restriction: { factions: ['neon'], sides: ['dawn'] },
  rarity: 'common',
  element: 'shadow',
  price: 50,
  cost: 2,
  tribe: 'netrunner',
  attack: 1,
  health: 1,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'netrunner')) {
      grantKeyword(ctx, ally, 'quick')
    }
  },
  ability: {
    name: 'Hack',
    text: 'The enemy hero loses 1 energy.',
    cost: 3,
    activate(ctx) {
      drainEnergy(ctx, ctx.opponent, 1)
    },
    ai: { tags: [] }
  },
  ai: { value: 3, tags: ['buff', 'tribe'] },
  art: {
    subject:
      'Infiltrator of Midnight: a barrel-chested adult android woman with a smooth metal scalp and glowing tattoos on the cheeks, wearing a VR visor, dressed in a cropped jacket with holo patches, slipping through a glowing doorway, with wide-eyed wonder, amber accents, neon cyberpunk future style'
  }
})
