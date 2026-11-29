import '@/app/(protected)/(cards)/utils/catalog'
import { describe, expect, it } from 'vitest'
import { describeLog, describePhase, PhaseLog, replayHistory } from '@/app/(protected)/(battle)/utils/matchLog'
import { starterDeck } from '@/app/(protected)/(cards)/data/starters'
import { chooseTimeline } from '@/app/(protected)/(engine)/ai/chooseTimeline'
import { PhaseRecord } from '@/app/(protected)/(engine)/models/MatchRecord'
import { MatchState } from '@/app/(protected)/(engine)/models/MatchState'
import { createMatch, mulligan } from '@/app/(protected)/(engine)/utils/createMatch'
import { resolvePhase } from '@/app/(protected)/(engine)/utils/resolvePhase'
import { createTranslator } from '@/app/i18n/translate'

function opening(seed: number): MatchState {
  const { state } = createMatch({
    seed,
    decks: { a: starterDeck('kora-wildfang'), b: starterDeck('ilyra-starweaver') }
  })

  return mulligan(mulligan(state, 'a', [state.players.a.hand[0].uid]), 'b', [])
}

describe('match log and replay', () => {
  it('a match played again from its start and timelines reaches the same state, event by event', () => {
    const start = opening(11)
    const phases: PhaseRecord[] = []
    const logs: PhaseLog[] = []
    let state = start

    while (state.status === 'planning') {
      const timelines = { a: chooseTimeline(state, 'a', 2), b: chooseTimeline(state, 'b', 2) }
      const result = resolvePhase(state, timelines)

      phases.push({ phase: state.phase, timelines })
      logs.push({ phase: state.phase, before: state, events: result.events })
      state = result.state
    }

    const replay = replayHistory(JSON.parse(JSON.stringify({ start, phases })))

    expect(replay.state).toEqual(state)
    expect(replay.logs.map((log) => log.events)).toEqual(logs.map((log) => log.events))

    const t = createTranslator('es')
    const lines = describeLog(replay.logs, t)

    expect(lines[0]).toBe('— Fase 1 —')
    expect(lines.some((line) => line.startsWith('Fin de la partida'))).toBe(true)
    expect(lines.every((line) => !line.includes('battle.'))).toBe(true)
  })

  it('names each slot after the ally in it at that moment', () => {
    const before = opening(3)
    const events = [
      { type: 'summon' as const, player: 'a' as const, cardId: 'scarred-raptor', uid: 900, slot: 2 },
      {
        type: 'attack' as const,
        attacker: { player: 'a' as const, slot: 2 },
        target: { player: 'b' as const, slot: 0 }
      },
      { type: 'death' as const, player: 'a' as const, cardId: 'scarred-raptor', slot: 2 },
      {
        type: 'miss' as const,
        attacker: { player: 'a' as const, slot: 2 },
        target: { player: 'b' as const, slot: 'hero' as const }
      }
    ]
    const lines = describePhase({ phase: 1, before, events }, createTranslator('en'))

    expect(lines[0]).toBe('Scarred Raptor enters slot 3')
    expect(lines[1]).toBe("Scarred Raptor attacks Ilyra Starweaver's slot 1")
    expect(lines[2]).toBe('Scarred Raptor dies')
    expect(lines[3]).toContain("Kora Wildfang's slot 3")
  })
})
