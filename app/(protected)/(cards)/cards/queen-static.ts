import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damage, discardRandom, handSize } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'queen-static',
  type: 'hero',
  name: 'Queen Static',
  text: 'Interference (4): the rival immediately discards 1 random card (2 if they have more than 2 cards in hand). At the end of each phase, deal 2 lightning damage to the enemy hero.',
  flavor: 'She lives in the noise between channels.',
  faction: 'neon',
  side: 'eclipse',
  restriction: { heroes: ['queen-static'] },
  rarity: 'epic',
  element: 'lightning',
  cost: 0,
  health: 49,
  ability: {
    name: 'Interference',
    text: 'The rival immediately discards 1 random card (2 if they have more than 2 cards in hand).',
    cost: 4,
    // Right away, in the middle of the phase: a card the rival had programmed for later in the phase (to play it or
    // turn it into Chronos) can be the one discarded, and that action fails ("the card is gone").
    activate(ctx) {
      const count = handSize(ctx, ctx.opponent) > 2 ? 2 : 1

      for (let i = 0; i < count; i++) {
        discardRandom(ctx, ctx.opponent)
      }
    },
    ai: { tags: ['disrupt'] }
  },
  onPhaseEnd(ctx) {
    damage(ctx, { player: ctx.opponent, slot: 'hero' }, 2)
  },
  ai: { value: 0 },
  art: {
    subject: 'a glitching digital queen made of static and neon light sitting on a throne of broken screens'
  }
})
