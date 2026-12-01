import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { heal, self, slotOf, stunAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'timeless-wanderer',
  type: 'ally',
  name: 'Timeless Wanderer',
  text: 'At the start of each phase: it heals 3. Its ability is paid with energy (⚡).',
  faction: 'neutral',
  restriction: { sides: ['dawn'] },
  rarity: 'legendary',
  element: 'time',
  price: 2240,
  cost: 5,
  tribe: 'drifter',
  keywords: ['guardian', 'retaliate'],
  attack: 4,
  health: 11,
  ability: {
    name: 'Daze',
    text: 'Stun an enemy ally.',
    cost: 2,
    resource: 'energy',
    targets: ['enemyAlly'],
    activate(ctx) {
      stunAt(ctx, ctx.targets[0])
    }
  },
  onPhaseStart(ctx) {
    const me = self(ctx)
    const ref = me ? slotOf(ctx, me) : null

    if (ref) {
      heal(ctx, ref, 3)
    }
  },
  ai: { value: 4, tags: ['ability', 'energy', 'defense'] },
  art: {
    subject:
      'Timeless Wanderer: a hunched middle-aged halfling man with ruddy skin, chestnut hair in thick dreadlocks, a full beard and a crooked broken nose, wearing a beaded headband, dressed in a pirate greatcoat with clock-face buttons, leaning on a carved walking staff, with a mischievous wink, magenta accents, time rift wanderer style'
  }
})
