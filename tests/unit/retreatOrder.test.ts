import { describe, expect, it } from 'vitest'
import { refsFor } from '@/app/(protected)/(battle)/utils/targets'
import { planTimeline } from '@/app/(protected)/(engine)/ai/planTimeline'
import { getCard } from '@/app/(protected)/(engine)/utils/registry'
import { match, play, run } from '@/tests/support/cardPlay'
import { give, place, timeline } from '@/tests/support/testCards'

/** Retreat!: returns any ally, yours or the rival's, to its owner's hand. */
describe('Retreat!', () => {
  it('aims at any ally', () => {
    expect(getCard('retreat-order').targets).toEqual(['anyAlly'])
  })

  it("returns an enemy ally to its owner's hand", () => {
    const state = match()

    place(state, 'b', 'test-soldier', 2)

    const after = playCard(state, { player: 'b', slot: 2 })

    expect(after.players.b.allies[2]).toBeNull()
    expect(after.players.b.hand.map((card) => card.cardId)).toContain('test-soldier')
    expect(after.players.a.hand.map((card) => card.cardId)).not.toContain('test-soldier')
  })

  it('returns an ally of yours to your hand', () => {
    const state = match()

    place(state, 'a', 'test-soldier', 1)

    const after = playCard(state, { player: 'a', slot: 1 })

    expect(after.players.a.allies[1]).toBeNull()
    expect(after.players.a.hand.map((card) => card.cardId)).toContain('test-soldier')
  })

  it('can aim at a stealthy ally of yours but not at a hidden enemy one', () => {
    const state = match()

    place(state, 'a', 'test-sneak', 0)
    place(state, 'b', 'test-sneak', 0)
    place(state, 'b', 'test-soldier', 3)

    expect(refsFor(state, 'a', 'anyAlly')).toEqual([
      { player: 'b', slot: 3 },
      { player: 'a', slot: 0 }
    ])

    const card = give(state, 'a', 'retreat-order')

    state.players.a.chronos = 10

    const result = run(state, timeline({ kind: 'play', cardUid: card.uid, targets: [{ player: 'b', slot: 0 }] }))

    expect(result.events.some((event) => event.type === 'fail')).toBe(true)
    expect(result.state.players.b.allies[0]).not.toBeNull()
  })

  it('the CPU uses it on the strongest enemy ally', () => {
    const state = match()

    place(state, 'b', 'test-archer', 0)
    place(state, 'b', 'test-soldier', 1)
    place(state, 'a', 'test-guard', 0)
    state.players.a.hand = []

    const card = give(state, 'a', 'retreat-order')

    // Full Chronos capacity: the CPU doesn't sacrifice the card for more.
    state.players.a.chronos = 10
    state.players.a.chronosCapacity = 10

    const plays = planTimeline(state, 'a').filter((action) => action.kind === 'play' && action.cardUid === card.uid)

    expect(plays).toEqual([{ kind: 'play', cardUid: card.uid, targets: [{ player: 'b', slot: 1 }] }])
  })
})

function playCard(state: ReturnType<typeof match>, target: { player: 'a' | 'b'; slot: number }) {
  return play(state, give(state, 'a', 'retreat-order').uid, [target])
}
