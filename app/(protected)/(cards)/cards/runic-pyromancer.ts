import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { heal, seekTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'runic-pyromancer',
  type: 'ally',
  name: 'Runic Pyromancer',
  text: 'When it enters: put the first Magus of your deck on top of it. Its ability is paid with energy (⚡).',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['dawn'] },
  rarity: 'common',
  element: 'fire',
  resist: ['arcane'],
  price: 50,
  cost: 4,
  tribe: 'magus',
  attack: 4,
  health: 4,
  ability: {
    name: 'Mend',
    text: 'An ally of yours heals 5.',
    cost: 2,
    resource: 'energy',
    targets: ['friendlyAlly'],
    activate(ctx) {
      heal(ctx, ctx.targets[0], 5)
    }
  },
  onEnter(ctx) {
    seekTribe(ctx, ctx.owner, 'magus', 'top')
  },
  ai: { value: 3, tags: ['ability', 'aggro', 'energy', 'tribe'] },
  art: {
    subject:
      'Runic Pyromancer: a petite adult elf woman with golden skin, auburn hair in thick dreadlocks and a bandaged forehead, wearing a thin silver circlet, dressed in a high-collared sorcerer coat, conjuring a spiral of flame, with a booming laugh, ivory accents, medieval magic order style'
  }
})
