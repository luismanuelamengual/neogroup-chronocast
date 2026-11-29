import { describe, expect, it } from 'vitest'
import { autoAttackActions } from '@/app/(protected)/(battle)/utils/autoAttack'
import { ACTIONS_PER_PHASE } from '@/app/(protected)/(engine)/data/rules'
import { MatchState } from '@/app/(protected)/(engine)/models/MatchState'
import { MatchEngine } from '@/app/(protected)/(engine)/utils/engine'
import { place, testMatch } from '@/tests/support/testCards'

const HERO_B = { player: 'b', slot: 'hero' } as const

function richMatch(): MatchState {
  const state = testMatch(1)

  state.players.a.chronos = 10
  state.players.b.chronos = 10

  return state
}

describe('autoAttackActions', () => {
  it('attacks the enemy hero with every ally that can, then the hero with its weapon', () => {
    const state = richMatch()
    const first = place(state, 'a', 'test-soldier', 0)
    const frozen = place(state, 'a', 'test-soldier', 2)
    const last = place(state, 'a', 'test-soldier', 4)

    new MatchEngine(state).afflict({ player: 'a', slot: 2 }, 'freeze', 0)
    state.players.a.hero.weapon = { card: { uid: 900, cardId: 'test-sword' }, attack: 10, durability: 3 }

    const actions = autoAttackActions(state, 'a', [])

    expect(actions).toEqual([
      { kind: 'allyAttack', allyUid: first.uid, target: HERO_B },
      { kind: 'allyAttack', allyUid: last.uid, target: HERO_B },
      { kind: 'heroAttack', target: HERO_B }
    ])
    expect(actions.some((action) => action.kind === 'allyAttack' && action.allyUid === frozen.uid)).toBe(false)
  })

  it('skips who already attacked, leaves out the hero without a weapon, and stops when the timeline is full', () => {
    const state = richMatch()
    const soldier = place(state, 'a', 'test-soldier', 0)
    const other = place(state, 'a', 'test-soldier', 1)
    const programmed = [{ kind: 'allyAttack' as const, allyUid: soldier.uid, target: HERO_B }]

    expect(autoAttackActions(state, 'a', programmed)).toEqual([
      { kind: 'allyAttack', allyUid: other.uid, target: HERO_B }
    ])
    const full = Array.from({ length: ACTIONS_PER_PHASE }, () => programmed[0])

    expect(autoAttackActions(state, 'a', full)).toEqual([])
  })
})
