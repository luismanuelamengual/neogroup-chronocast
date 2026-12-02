import { describe, expect, it } from 'vitest'
import { match, playCard, run } from '@/tests/support/cardPlay'
import { place, timeline } from '@/tests/support/testCards'

const HERO_A = { player: 'a', slot: 'hero' } as const

/** The lone hero build (a hero fighting without allies): Lone Wolf Pelt and Harpoon of the Quarry. */
describe('Lone hero', () => {
  it('Lone Wolf Pelt attaches to the hero without a target', () => {
    const state = playCard(match(), 'lone-wolf-pelt')

    expect(state.players.a.hero.attachments?.map((card) => card.cardId)).toEqual(['lone-wolf-pelt'])
    expect(state.players.a.hand.some((card) => card.cardId === 'lone-wolf-pelt')).toBe(false)
  })

  it('Lone Wolf Pelt heals the hero 3 each phase while it has no allies', () => {
    let state = playCard(match(), 'lone-wolf-pelt')

    state.players.a.hero.health = 30
    state = run(state).state
    expect(state.players.a.hero.health).toBe(33)
    state = run(state).state
    expect(state.players.a.hero.health).toBe(36)
  })

  it('Lone Wolf Pelt does nothing while the hero has an ally', () => {
    let state = playCard(match(), 'lone-wolf-pelt')

    place(state, 'a', 'test-soldier', 0)
    state.players.a.hero.health = 30
    state = run(state).state
    expect(state.players.a.hero.health).toBe(30)
  })

  it("Harpoon of the Quarry: the hero's Retaliate with it doesn't wear it down", () => {
    let state = playCard(match(), 'harpoon-of-the-quarry')
    const soldier = place(state, 'b', 'test-soldier', 0)

    soldier.enteredPhase = 0
    state.players.b.chronos = 10
    state = run(state, undefined, timeline({ kind: 'allyAttack', allyUid: soldier.uid, target: HERO_A })).state

    expect(state.players.a.hero.weapon?.card.cardId).toBe('harpoon-of-the-quarry')
    expect(state.players.b.allies[0]?.health).toBe(20 - 4)
    expect(state.players.a.hero.weapon?.durability).toBe(4)
  })
})
