import { describe, expect, it } from 'vitest'
import { useBattleStore } from '@/app/(protected)/(battle)/stores/battle'
import { MatchView } from '@/app/(protected)/(pvp)/models/MatchView'
import { testMatch } from '@/tests/support/testCards'

describe('battle store online', () => {
  // When the 90 s ran out online, the clock pressed Ready on every render while waiting for the rival, and
  // each press updated the store (a new render, a new press...): React stopped it with "Maximum update depth
  // exceeded" and both players saw the error screen. Pressing Ready again must change nothing.
  it('pressing Ready again while waiting for the rival does not update the store', async () => {
    const sent: number[] = []
    const state = testMatch()

    useBattleStore.setState({
      online: {
        matchId: 1,
        submitMulligan: () => new Promise<MatchView>(() => {}),
        // The server answers later (the rival hasn't sent its timeline yet).
        submitPlan: (phase) => {
          sent.push(phase)

          return new Promise<MatchView>(() => {})
        },
        forfeit: () => new Promise<MatchView>(() => {})
      },
      state,
      mode: 'planning',
      submitted: false,
      timeline: [],
      selection: { kind: 'hero', ability: null }
    })

    const pressReady = () => {
      useBattleStore.getState().select(null)
      void useBattleStore.getState().ready()
    }

    pressReady()
    expect(useBattleStore.getState().submitted).toBe(true)
    expect(sent).toEqual([state.phase])

    let updates = 0
    const stop = useBattleStore.subscribe(() => updates++)

    for (let i = 0; i < 5; i++) {
      pressReady()
    }

    stop()
    expect(updates).toBe(0)
    expect(sent).toEqual([state.phase])
  })
})
