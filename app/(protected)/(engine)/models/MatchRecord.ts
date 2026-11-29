import { MatchEvent } from '@/app/(protected)/(engine)/models/MatchEvent'
import { MatchResult, MatchState } from '@/app/(protected)/(engine)/models/MatchState'
import { Timeline } from '@/app/(protected)/(engine)/models/PlannedAction'
import { PlayerId } from '@/app/(protected)/(engine)/models/PlayerId'

/** What both sides programmed in a phase. */
export interface PhaseRecord {
  phase: number
  timelines: Record<PlayerId, Timeline>
}

/**
 * Enough to play a match again exactly: the state when phase 1 is programmed
 * (seed and random generator, both decks in order, the hands after the
 * mulligans) and the timelines of every phase. The engine is deterministic,
 * so resolving them in order rebuilds every event.
 */
export interface MatchHistory {
  start: MatchState
  phases: PhaseRecord[]
}

/** A phase as one screen saw it: the board when it was programmed (redacted online) and its events. */
export interface PhaseSnapshot {
  phase: number
  before: MatchState
  events: MatchEvent[]
}

/**
 * A match exported from the battle screen (Log → Copy or Download): to send it
 * and play it again with `yarn replay <file>`. Online the screen never knows
 * the rival's hidden cards nor the random generator, so `start` is null and
 * `snapshots` keep what the screen saw of each phase instead.
 */
export interface MatchRecord {
  format: 'chronocast-match'
  version: 1
  appVersion: string
  exportedAt: string
  mode: 'local' | 'online'
  matchId: number | null
  /** The side of whoever exported it. */
  me: PlayerId
  heroes: Record<PlayerId, string>
  start: MatchState | null
  phases: PhaseRecord[]
  result: MatchResult | null
  /** Online: each phase as this screen saw it. */
  snapshots?: PhaseSnapshot[]
  /** The written log, as the screen showed it. */
  log: string[]
}
