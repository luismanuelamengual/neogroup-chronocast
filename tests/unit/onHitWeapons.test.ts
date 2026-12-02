import { describe, expect, it } from 'vitest'
import { findCard as getCard } from '@/app/(protected)/(cards)/utils/catalog'
import { MatchState } from '@/app/(protected)/(engine)/models/MatchState'
import { SlotRef } from '@/app/(protected)/(engine)/models/SlotRef'
import { match, run } from '@/tests/support/cardPlay'
import { place, timeline } from '@/tests/support/testCards'

const HERO_B: SlotRef = { player: 'b', slot: 'hero' }
const ALLY_B: SlotRef = { player: 'b', slot: 0 }

/** The hero of `a` holds a weapon of the catalog; `b` has a sturdy ally in its first slot. */
function setup(weaponId: string): MatchState {
  const state = match()
  const definition = getCard(weaponId)
  const victim = place(state, 'b', 'neon-thug', 0)

  victim.health = victim.maxHealth = 40
  state.players.a.hero.weapon = {
    card: { uid: state.nextUid++, cardId: weaponId },
    attack: definition.attack!,
    durability: definition.durability!
  }

  return state
}

const attack = (state: MatchState, target: SlotRef) => run(state, timeline({ kind: 'heroAttack', target })).state

/** Weapons whose hits leave a mark on what they hit (an ally, and some of them a hero too). */
describe('weapons with an effect on the hit', () => {
  it('Venom Dart Blowgun poisons the ally or the hero it hits', () => {
    // The poison already ticked once when the phase ended (2 → 1).
    expect(attack(setup('venom-dart-blowgun'), ALLY_B).players.b.allies[0]!.poison).toBeGreaterThan(0)
    expect(attack(setup('venom-dart-blowgun'), HERO_B).players.b.hero.poison).toBeGreaterThan(0)
  })

  it('Staff of the Long Winter freezes the ally or the hero it hits', () => {
    const ally = attack(setup('staff-of-the-long-winter'), ALLY_B)
    const hero = attack(setup('staff-of-the-long-winter'), HERO_B)

    expect(ally.players.b.allies[0]!.frozenUntilPhase).toBeGreaterThanOrEqual(ally.phase)
    expect(hero.players.b.hero.frozenUntilPhase).toBeGreaterThanOrEqual(hero.phase)
  })

  it('Concussion Maul stuns the ally it hits', () => {
    const state = setup('concussion-maul')
    const phase = state.phase
    const next = attack(state, ALLY_B)

    expect(next.players.b.allies[0]!.stunnedUntilPhase).toBe(phase)
  })

  it('Null Edge leaves the ally it hits with no attack, if it survives', () => {
    const next = attack(setup('null-edge'), ALLY_B)

    expect(next.players.b.allies[0]!.attack).toBe(0)
  })
})
