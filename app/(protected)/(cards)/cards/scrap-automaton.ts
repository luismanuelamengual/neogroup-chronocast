import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffSelf, seek } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'scrap-automaton',
  type: 'ally',
  name: 'Scrap Automaton',
  text: 'Scrap: when an artifact of yours leaves play, it gains +2 attack and +2 health. Its ability is paid with energy (⚡).',
  flavor: 'Built from what the others threw away.',
  faction: 'clockwork',
  restriction: { sides: ['eclipse'] },
  rarity: 'common',
  price: 60,
  cost: 4,
  tribe: 'automaton',
  attack: 1,
  health: 2,
  onArtifactLeave(ctx) {
    buffSelf(ctx, 2, 2)
  },
  ability: {
    name: 'Scavenge',
    text: 'Draw the first artifact of your deck.',
    cost: 2,
    resource: 'energy',
    activate(ctx) {
      seek(ctx, ctx.owner, (card) => card.type === 'artifact')
    },
    ai: { tags: ['draw'] }
  },
  ai: { value: 2 },
  art: {
    subject:
      'Scrap Automaton: a rickety automaton patched together from mismatched brass plates, pipes and gears, one glowing eye, standing in a junkyard, full body, copper and yellow accents, steampunk steam era style'
  }
})
