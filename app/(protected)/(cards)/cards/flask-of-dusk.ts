import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffThisPhaseAt, damage } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'flask-of-dusk',
  type: 'item',
  name: 'Flask of Dusk',
  text: 'An ally of yours gains +6 attack this phase and your hero takes 3 shadow damage. Instant.',
  flavor: 'Tastes like the end of a long day.',
  faction: 'neutral',
  restriction: { sides: ['eclipse'] },
  rarity: 'uncommon',
  price: 140,
  cost: 2,
  speed: 'instant',
  targets: ['friendlyAlly'],
  onPlay(ctx) {
    buffThisPhaseAt(ctx, ctx.targets[0], 6)
    damage(ctx, { player: ctx.owner, slot: 'hero' }, 3, 'shadow')
  },
  ai: { value: 2, tags: ['buff'] },
  art: {
    subject:
      'Flask of Dusk: a small flask made of blackened iron with gold inlay, stuck in the sand, framed by drifting embers, turquoise accents, time rift wanderer style'
  }
})
