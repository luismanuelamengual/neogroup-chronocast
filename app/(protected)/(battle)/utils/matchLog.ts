import { MatchEvent } from '@/app/(protected)/(engine)/models/MatchEvent'
import { MatchHistory, MatchRecord, PhaseRecord, PhaseSnapshot } from '@/app/(protected)/(engine)/models/MatchRecord'
import { MatchEndReason, MatchResult, MatchState } from '@/app/(protected)/(engine)/models/MatchState'
import { PLAYER_IDS, PlayerId } from '@/app/(protected)/(engine)/models/PlayerId'
import { SlotRef } from '@/app/(protected)/(engine)/models/SlotRef'
import { getCard } from '@/app/(protected)/(engine)/utils/registry'
import { resolvePhase } from '@/app/(protected)/(engine)/utils/resolvePhase'
import { Translator } from '@/app/i18n/translate'

/** The events of a resolved phase, with the board as it was when the phase was programmed (to name the allies). */
export type PhaseLog = PhaseSnapshot

type CardName = (id: string) => string

/**
 * The lines of the log of a phase. Each side is named after its hero and each
 * slot after the ally in it at that moment: the board of `before`, followed
 * along the events (summons, moves, deaths, contracts).
 */
export function describePhase(log: PhaseLog, t: Translator, card: CardName = (id) => getCard(id).name): string[] {
  const allies: Record<PlayerId, (string | null)[]> = {
    a: log.before.players.a.allies.map((unit) => unit?.cardId ?? null),
    b: log.before.players.b.allies.map((unit) => unit?.cardId ?? null)
  }
  const heroes = { a: log.before.players.a.hero.cardId, b: log.before.players.b.hero.cardId }
  const player = (id: PlayerId) => card(heroes[id])

  const ref = (target: SlotRef) => {
    if (target.slot === 'hero') {
      return card(heroes[target.player])
    }

    const id = allies[target.player][target.slot]

    return id ? card(id) : t('battle.slotOf', { slot: target.slot + 1, player: player(target.player) })
  }

  const lines: string[] = []
  /** The heading of a step, written before its first line (a step where nothing happened has none). */
  let step: string | null = null

  for (const event of log.events) {
    if (event.type === 'step') {
      step = t('battle.events.step', { step: event.step + 1 })
      continue
    }

    // The start of the next phase (draws, poison, burns) comes at the end of the resolution.
    if (event.type === 'phaseStart') {
      step = t('battle.events.phaseStart', { phase: event.phase })
      continue
    }

    const line = describeEvent(event, t, player, ref, card)

    if (line) {
      if (step) {
        lines.push(step)
        step = null
      }

      lines.push(line)
    }

    // The board changes after the line, so a death still names who died.
    switch (event.type) {
      case 'summon':
        allies[event.player][event.slot] = event.cardId
        break

      case 'move': {
        const moved = allies[event.player][event.from]

        allies[event.player][event.from] = allies[event.player][event.to]
        allies[event.player][event.to] = moved
        break
      }

      case 'death':
        allies[event.player][event.slot] = null
        break

      case 'contract': {
        const from = allies[event.from].indexOf(event.cardId)

        if (from >= 0) {
          allies[event.from][from] = null
        }

        allies[event.player][event.slot] = event.cardId
        break
      }

      case 'contractEnd':
        if (event.slot != null) {
          allies[event.owner][event.slot] = event.cardId
        }

        break
    }
  }

  return lines
}

/** One line of the log for an event, or null for the events that need none (steps, draws, the action announcements). */
function describeEvent(
  event: MatchEvent,
  t: Translator,
  player: (id: PlayerId) => string,
  ref: (target: SlotRef) => string,
  card: CardName
): string | null {
  switch (event.type) {
    case 'burn':
      return t('battle.events.burn', { player: player(event.player), card: card(event.cardId) })
    case 'fatigue':
      return t('battle.events.fatigue', { player: player(event.player), amount: event.damage })
    case 'sacrifice':
      return t('battle.events.sacrifice', {
        player: player(event.player),
        card: card(event.cardId),
        capacity: event.capacity
      })
    case 'play':
      return t('battle.events.play', { player: player(event.player), card: card(event.cardId) })
    case 'summon':
      return t('battle.events.summon', { card: card(event.cardId), slot: event.slot + 1 })
    case 'attach':
      return event.target && event.target.slot !== 'hero'
        ? t('battle.events.attachAlly', {
            player: player(event.player),
            card: card(event.cardId),
            target: ref(event.target)
          })
        : t('battle.events.attach', { player: player(event.player), card: card(event.cardId) })
    case 'artifact':
      return t('battle.events.artifact', { player: player(event.player), card: card(event.cardId) })
    case 'gearDestroyed':
      return t(`battle.events.gearDestroyed_${event.kind}`, { player: player(event.player), card: card(event.cardId) })
    case 'gearWorn':
      return event.kind === 'weapon'
        ? t('battle.events.weaponWorn', { player: player(event.player), amount: event.amount })
        : t('battle.events.armorWorn', { player: player(event.player), amount: event.amount })
    case 'gearRepaired':
      return event.kind === 'weapon'
        ? t('battle.events.weaponRepaired', { player: player(event.player), amount: event.amount })
        : t('battle.events.armorRepaired', { player: player(event.player), amount: event.amount })
    case 'artifactSpent':
      return t('battle.events.artifactSpent', { card: card(event.cardId) })
    case 'location':
      return t('battle.events.location', { player: player(event.player), card: card(event.cardId) })
    case 'trapSet':
      return t('battle.events.trapSet', { player: player(event.player) })
    case 'trapTriggered':
      return t('battle.events.trapTriggered', { player: player(event.player), card: card(event.cardId) })
    case 'disabled':
      return t('battle.events.disabled', { player: player(event.player), card: card(event.cardId) })
    case 'recharge':
      return t('battle.events.recharge', { card: card(event.cardId), amount: event.amount })
    case 'attack':
      return t('battle.events.attack', { attacker: ref(event.attacker), target: ref(event.target) })
    case 'miss':
      return t('battle.events.miss', { attacker: ref(event.attacker), target: ref(event.target) })
    case 'damage':
      if (event.status) {
        return t(`battle.events.damage_${event.status === 'burn' ? 'burn' : 'poison'}`, {
          target: ref(event.target),
          amount: event.amount
        })
      }

      if (event.amount <= 0) {
        return t('battle.events.damageNone', { target: ref(event.target), absorbed: event.absorbed })
      }

      return event.absorbed > 0
        ? t('battle.events.damageAbsorbed', {
            target: ref(event.target),
            amount: event.amount,
            absorbed: event.absorbed
          })
        : event.element
          ? t('battle.events.damageElement', {
              target: ref(event.target),
              amount: event.amount,
              element: t(`game.elements.${event.element}`)
            })
          : t('battle.events.damage', { target: ref(event.target), amount: event.amount })
    case 'shieldBlock':
      return t('battle.events.shieldBlock', { target: ref(event.target) })
    case 'heal':
      return t('battle.events.heal', { target: ref(event.target), amount: event.amount })
    case 'buff':
      return t('battle.events.buff', { target: ref(event.target), attack: event.attack, health: event.health })
    case 'stun':
      return t('battle.events.stun', { target: ref(event.target) })
    case 'status':
      return t(`battle.events.status_${event.status}`, { target: ref(event.target), amount: event.amount })
    case 'cleanse':
      return t('battle.events.cleanse', { target: ref(event.target) })
    case 'energy':
      return event.amount > 0
        ? t('battle.events.energyGain', { player: player(event.player), amount: event.amount })
        : t('battle.events.energyLoss', { player: player(event.player), amount: -event.amount })
    case 'move':
      return t('battle.events.move', { player: player(event.player), from: event.from + 1, to: event.to + 1 })
    case 'death':
      return t('battle.events.death', { card: card(event.cardId) })
    case 'returnToHand':
      return t('battle.events.returnToHand', { card: card(event.cardId) })
    case 'heroFell':
      return t('battle.events.heroFell', { player: player(event.player) })
    case 'chronos':
      return event.amount < 0
        ? t('battle.events.chronosLoss', { player: player(event.player), amount: -event.amount })
        : t('battle.events.chronos', { player: player(event.player), amount: event.amount })
    case 'boon':
      return t(`battle.events.boon_${event.kind}`, {
        player: player(event.player),
        amount: event.amount,
        phase: event.untilPhase
      })
    case 'discard':
      return t('battle.events.discard', { player: player(event.player), card: card(event.cardId) })
    case 'veil':
      return t('battle.events.veil', { player: player(event.player), amount: event.attack, phase: event.untilPhase })
    case 'contract':
      return t('battle.events.contract', { player: player(event.player), card: card(event.cardId) })
    case 'contractEnd':
      return t('battle.events.contractEnd', { card: card(event.cardId) })
    case 'fail':
      return t('battle.events.fail', {
        player: player(event.player),
        step: event.step + 1,
        reason: t(`battle.fail.${event.reason}`)
      })
    case 'end':
      return event.winner
        ? t('battle.events.endWinner', {
            player: player(event.winner),
            reason: t(`battle.end.${event.reason as MatchEndReason}`)
          })
        : t('battle.events.endDraw', { reason: t(`battle.end.${event.reason as MatchEndReason}`) })
    default:
      return null
  }
}

/** The whole written log, oldest phase first, with a heading line for each phase. */
export function describeLog(logs: PhaseLog[], t: Translator, card?: CardName): string[] {
  return logs.flatMap((log) => [`— ${t('battle.phase', { phase: log.phase })} —`, ...describePhase(log, t, card)])
}

/** Plays a match again from its history: each phase resolved in order. The state it reaches and the log of every phase. */
export function replayHistory(history: MatchHistory): { state: MatchState; logs: PhaseLog[] } {
  let state = history.start
  const logs: PhaseLog[] = []

  for (const record of history.phases) {
    if (state.status !== 'planning') {
      break
    }

    const resolved = resolvePhase(state, record.timelines)

    logs.push({ phase: state.phase, before: state, events: resolved.events })
    state = resolved.state
  }

  return { state, logs }
}

/** The record to export of the match on the battle screen. */
export function buildMatchRecord(options: {
  appVersion: string
  mode: 'local' | 'online'
  matchId: number | null
  me: PlayerId
  state: MatchState
  start: MatchState | null
  phases: PhaseRecord[]
  result: MatchResult | null
  snapshots?: PhaseSnapshot[]
  log: string[]
}): MatchRecord {
  const { state, ...rest } = options

  return {
    format: 'chronocast-match',
    version: 1,
    exportedAt: new Date().toISOString(),
    heroes: Object.fromEntries(PLAYER_IDS.map((id) => [id, state.players[id].hero.cardId])) as Record<PlayerId, string>,
    ...rest
  }
}
