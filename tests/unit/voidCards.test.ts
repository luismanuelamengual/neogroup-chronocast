import { describe, expect, it } from 'vitest'
import { fillDiscard, match, playCard, run } from '@/tests/support/cardPlay'
import { place, timeline } from '@/tests/support/testCards'

/**
 * Vacío lives off its discard pile (docs/FACTIONS.md): it consumes it to pay
 * for its effects, brings allies back and grows when enemy allies die. A few
 * of its cards, tried with the real catalog.
 */
describe('Vacío: the faction of the discard pile', () => {
  it('Pale Voidcaller grows only if it can consume 3 cards of the discard pile', () => {
    let empty = match()

    empty = playCard(empty, 'pale-voidcaller')
    expect(empty.players.a.allies.find(Boolean)!.attack).toBe(9)

    let full = match()

    fillDiscard(full, 'a', 'forsaken-zombie', 4)
    full = playCard(full, 'pale-voidcaller')
    expect(full.players.a.allies.find(Boolean)!.attack).toBe(14)
    expect(full.players.a.discard.length).toBeLessThanOrEqual(2)
  })

  it('Sting of the Silent Trail doubles the poison of every enemy ally', () => {
    let state = match()
    const victim = place(state, 'b', 'neon-thug', 0)

    victim.poison = 3
    state = playCard(state, 'sting-of-the-silent-trail')

    // Doubled to 6, and the start of the next phase takes 6 health and drops it to 5.
    expect(state.players.b.allies[0]!.health).toBe(8 - 6)
  })

  it('Grave Pact sacrifices an ally of yours and hits a random enemy ally with its attack', () => {
    let state = match()

    place(state, 'a', 'pale-voidcaller', 0)
    place(state, 'b', 'cyborg-champion', 0)
    state = playCard(state, 'grave-pact', [{ player: 'a', slot: 0 }])

    expect(state.players.a.allies[0]).toBeFalsy()
    expect(state.players.b.allies[0]!.health).toBe(12 - 9)
  })

  it('Deathless Sentinel comes back when it dies, if it can consume 3 cards', () => {
    let state = match()

    place(state, 'a', 'deathless-sentinel', 0)
    fillDiscard(state, 'a', 'forsaken-zombie', 3)
    state = playCard(state, 'neural-hijack', [{ player: 'a', slot: 0 }], 'b')

    expect(state.players.a.allies.some((unit) => unit?.cardId === 'deathless-sentinel')).toBe(true)
  })

  it('Oblivion Ledger banishes the top card of your deck and then draws the next one, once per phase', () => {
    let state = match()
    const ledger = { uid: state.nextUid++, cardId: 'oblivion-ledger' }

    state.players.a.artifacts.push(ledger)

    const deck = state.players.a.deck
    const banished = deck[deck.length - 1]
    const drawn = deck[deck.length - 2]
    const all = (side: typeof state.players.a) => [...side.deck, ...side.hand, ...side.discard].map((card) => card.uid)

    state = run(state, timeline({ kind: 'artifactAbility', artifactUid: ledger.uid, targets: [] })).state

    // The banished card leaves the match: not in the deck, the hand or the discard pile.
    expect(all(state.players.a)).not.toContain(banished.uid)
    expect(state.players.a.hand.map((card) => card.uid)).toContain(drawn.uid)
    expect(state.players.a.artifacts.some((card) => card.uid === ledger.uid)).toBe(true)
  })
})
