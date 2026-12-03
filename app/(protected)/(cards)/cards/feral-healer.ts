import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { heal, markPrey } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'feral-healer',
  type: 'ally',
  name: 'Feral Healer',
  text: 'When it attacks: the ally it attacks becomes your Prey.',
  faction: 'primal',
  restriction: { factions: ['primal'], sides: ['dawn'] },
  rarity: 'common',
  resist: ['ice'],
  price: 60,
  cost: 3,
  tribe: 'caveborn',
  keywords: ['charge'],
  attack: 2,
  health: 5,
  onAttack(ctx, target) {
    markPrey(ctx, target)
  },
  ability: {
    name: 'Herbs',
    text: 'An ally of yours heals 4.',
    cost: 2,
    targets: ['friendlyAlly'],
    activate(ctx) {
      heal(ctx, ctx.targets[0], 4)
    },
    ai: { tags: [] }
  },
  ai: { value: 3, tags: ['heal'] },
  art: {
    subject:
      'Feral Healer: a broad-shouldered middle-aged neanderthal woman with olive skin, auburn hair in twin buns and sharp cheekbones, dressed in a leopard-skin wrap with bone beads, grinding herbs in a stone bowl, with a serene smile, lime green accents, prehistoric jungle era style'
  }
})
