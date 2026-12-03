'use client'

import './index.scss'
import classNames from 'classnames'
import { useEffect, useRef, useState } from 'react'
import { playSfx } from '@/app/(protected)/(art)/utils/sound'
import { ACTION_ICONS } from '@/app/(protected)/(battle)/utils/icons'
import { StepProjection } from '@/app/(protected)/(battle)/utils/projection'
import { ACTIONS_PER_PHASE, PLANNING_SECONDS } from '@/app/(protected)/(engine)/data/rules'
import { FailReason } from '@/app/(protected)/(engine)/models/MatchEvent'
import { MatchState } from '@/app/(protected)/(engine)/models/MatchState'
import { PlannedAction } from '@/app/(protected)/(engine)/models/PlannedAction'
import { PlayerId } from '@/app/(protected)/(engine)/models/PlayerId'
import { SlotRef } from '@/app/(protected)/(engine)/models/SlotRef'
import { MatchEngine } from '@/app/(protected)/(engine)/utils/engine'
import { getCard } from '@/app/(protected)/(engine)/utils/registry'
import { actionSpeed } from '@/app/(protected)/(engine)/utils/resolvePhase'
import { useCardName } from '@/app/i18n/cards/useCardName'
import { useT } from '@/app/i18n/I18nProvider'

const STEPS = Array.from({ length: ACTIONS_PER_PHASE }, (_, step) => step)

/** The card a "play" or "sacrifice" uses (looked up in the hand or discard pile at the start of the phase), or the ally of an ability. */
function actionCard(state: MatchState, player: PlayerId, action: PlannedAction): string | null {
  // An ally's ability is named after the ally.
  if (action.kind === 'allyAbility') {
    return state.players[player].allies.find((unit) => unit?.uid === action.allyUid)?.cardId ?? null
  }

  // An artifact's ability too, after the artifact.
  if (action.kind === 'artifactAbility') {
    return state.players[player].artifacts.find((card) => card.uid === action.artifactUid)?.cardId ?? null
  }

  if (action.kind !== 'play' && action.kind !== 'sacrifice') {
    return null
  }

  const side = state.players[player]
  const card = [...side.hand, ...side.discard].find((candidate) => candidate.uid === action.cardUid)

  return card?.cardId ?? null
}

function targetLabel(target: SlotRef | undefined): string {
  if (!target) {
    return ''
  }

  return target.slot === 'hero' ? '👑' : `${target.slot + 1}`
}

interface ActionBoxProps {
  action: PlannedAction | null
  state: MatchState
  player: PlayerId
  hidden?: boolean
  projection?: StepProjection
  failure?: FailReason | null
  active?: boolean
  done?: boolean
  onClick?: () => void
}

function ActionBox({ action, state, player, hidden, projection, failure, active, done, onClick }: ActionBoxProps) {
  const t = useT()
  const cardName = useCardName()

  if (hidden) {
    return <span className={classNames('action-box hidden', { filled: !!action })}>🂠</span>
  }

  if (!action || action.kind === 'wait') {
    return (
      <span className={classNames('action-box empty', { active, done })}>
        {projection && <span className="action-box__chronos">⌛{projection.chronos}</span>}
      </span>
    )
  }

  const cardId = actionCard(state, player, action)
  const speed = actionSpeed(new MatchEngine(state), player, action)
  const target =
    action.kind === 'allyAttack' || action.kind === 'heroAttack'
      ? targetLabel(action.target)
      : action.kind === 'move'
        ? `${action.toSlot + 1}`
        : targetLabel(
            action.kind === 'play' ||
              action.kind === 'heroAbility' ||
              action.kind === 'allyAbility' ||
              action.kind === 'artifactAbility'
              ? action.targets?.[0]
              : undefined
          )
  const label = cardId ? cardName(cardId) : t(`battle.actions.${action.kind}`)
  const ability =
    action.kind === 'heroAbility'
      ? getCard(state.players[player].hero.cardId).ability
      : (action.kind === 'allyAbility' || action.kind === 'artifactAbility') && cardId
        ? getCard(cardId).ability
        : undefined
  const energySpent = !!ability && (action.kind === 'heroAbility' || ability.resource === 'energy')
  const warning = failure ?? projection?.failure

  return (
    <button
      type="button"
      className={classNames('action-box', `speed-${speed}`, { active, done, failed: !!warning })}
      onClick={onClick}
      title={warning ? t(`battle.fail.${warning}`) : `${label} · ${t(`battle.speeds.${speed}`)}`}
    >
      <span className="action-box__icon">{ACTION_ICONS[action.kind]}</span>
      <span className="action-box__label">
        {action.kind === 'sacrifice' ? t('battle.actions.sacrifice') : label}
        {target && <strong> → {target}</strong>}
      </span>
      {projection && <span className="action-box__chronos">⌛{projection.chronos}</span>}
      {/* An ability paid with energy: the energy left after it. */}
      {projection && energySpent && <span className="action-box__energy">⚡{projection.energy}</span>}
      {warning && <span className="action-box__fail">✖</span>}
    </button>
  )
}

/**
 * The 90 s countdown. `onExpire` (pressing Ready) is called once when it reaches 0 and only while `armed`
 * (still programming): online the clock keeps running while waiting for the rival, and calling it on every
 * render there made a loop of updates that crashed the screen of both players when the time ran out.
 */
function Clock({
  deadline,
  running,
  armed,
  onExpire
}: {
  deadline: number
  running: boolean
  armed: boolean
  onExpire: () => void
}) {
  const [now, setNow] = useState(() => Date.now())
  // The latest callback, without making the expiry effect run again each time the parent renders a new one.
  const expire = useRef(onExpire)

  useEffect(() => {
    expire.current = onExpire
  }, [onExpire])

  useEffect(() => {
    if (!running) {
      return
    }

    const timer = setInterval(() => setNow(Date.now()), 250)

    return () => clearInterval(timer)
  }, [running])

  const left = running ? Math.max(0, Math.ceil((deadline - now) / 1000)) : 0
  const expired = armed && running && left === 0

  useEffect(() => {
    if (expired) {
      expire.current()
    }
  }, [expired])

  useEffect(() => {
    if (running && left > 0 && left <= 10) {
      playSfx('tick')
    }
  }, [running, left])

  const ratio = left / PLANNING_SECONDS

  return (
    <span className={classNames('timeline-clock', { urgent: running && left <= 10, idle: !running })}>
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="15.5" className="track" />
        <circle cx="18" cy="18" r="15.5" className="ring" strokeDasharray={`${ratio * 97.4} 97.4`} />
      </svg>
      <span className="timeline-clock__value">{running ? left : '⏳'}</span>
    </span>
  )
}

/** The clock of a phase without a time limit (the tutorial): a full ring, no countdown. */
function UntimedClock() {
  return (
    <span className="timeline-clock">
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="15.5" className="track" />
        <circle cx="18" cy="18" r="15.5" className="ring" strokeDasharray="97.4 97.4" />
      </svg>
      <span className="timeline-clock__value">∞</span>
    </span>
  )
}

interface TimelineBarProps {
  state: MatchState
  me: PlayerId
  rival: PlayerId
  actions: PlannedAction[]
  projection: StepProjection[]
  rivalActions: PlannedAction[] | null
  rivalReady: boolean
  /** Who the rival is (the computer, or the rival's name online). */
  rivalLabel: string
  planning: boolean
  /** Online: the timeline was sent, waiting for the rival. */
  waiting?: boolean
  step: number | null
  failures: Record<PlayerId, (FailReason | null)[]>
  deadline: number
  /** The phases have no time limit (the tutorial): no countdown, and Ready is never pressed by the clock. */
  untimed?: boolean
  /** While planning, how many of the 6 actions are still free (null hides the counter). */
  actionsLeft?: number | null
  onRemove: (index: number) => void
  onReady: () => void
  /** How many plain attacks at the enemy hero the quick-attack button would add (0 turns it off). */
  autoAttacks?: number
  /** Programs those attacks (hidden when not given). */
  onAutoAttack?: () => void
}

/**
 * The timelines in the middle of the board: the rival's 6 actions (face down
 * until the resolution) above, the player's below with the Chronos left after
 * each one, the 90 s clock and the Ready button.
 */
export default function TimelineBar({
  state,
  me,
  rival,
  actions,
  projection,
  rivalActions,
  rivalReady,
  rivalLabel,
  planning,
  waiting = false,
  step,
  failures,
  deadline,
  untimed = false,
  actionsLeft = null,
  onRemove,
  onReady,
  autoAttacks = 0,
  onAutoAttack
}: TimelineBarProps) {
  const t = useT()

  return (
    <div className="timeline-bar">
      <div className="timeline-bar__side">
        <span className={classNames('timeline-bar__rival', { ready: rivalReady })}>
          {rivalLabel}: {rivalReady ? t('battle.rivalReady') : t('battle.rivalThinking')}
        </span>
        {untimed ? (
          <UntimedClock />
        ) : (
          <Clock deadline={deadline} running={planning || waiting} armed={planning} onExpire={onReady} />
        )}
      </div>
      <div className="timeline-bar__steps">
        {STEPS.map((index) => (
          <div key={index} className={classNames('timeline-bar__step', { active: step === index })}>
            {/* Remounted when the rival's plan is revealed, so its boxes flip over one by one. */}
            <span
              key={rivalActions ? 'revealed' : 'hidden'}
              className={classNames('timeline-bar__rival-box', { revealed: !!rivalActions })}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <ActionBox
                action={rivalActions?.[index] ?? null}
                state={state}
                player={rival}
                hidden={!rivalActions}
                failure={failures[rival][index]}
                active={step === index}
                done={step != null && index < step}
              />
            </span>
            <span className="timeline-bar__number">{index + 1}</span>
            <ActionBox
              action={actions[index] ?? null}
              state={state}
              player={me}
              projection={planning ? projection[index] : undefined}
              failure={failures[me][index]}
              active={step === index}
              done={step != null && index < step}
              onClick={planning ? () => onRemove(index) : undefined}
            />
          </div>
        ))}
      </div>
      <div className="timeline-bar__side">
        {actionsLeft != null && (
          <span className={classNames('timeline-bar__left', { none: actionsLeft === 0 })}>
            <span className="timeline-bar__pips" aria-hidden="true">
              {STEPS.map((index) => (
                <i key={index} className={classNames({ on: index < ACTIONS_PER_PHASE - actionsLeft })} />
              ))}
            </span>
            {t('battle.actionsLeft', { count: actionsLeft })}
          </span>
        )}
        {onAutoAttack && (
          <button
            type="button"
            className="timeline-bar__auto"
            disabled={!planning || autoAttacks === 0}
            onClick={onAutoAttack}
            title={t('battle.autoAttack')}
            aria-label={t('battle.autoAttack')}
          >
            ⚔️👑
            {planning && autoAttacks > 0 && <span className="timeline-bar__auto-count">{autoAttacks}</span>}
          </button>
        )}
        <button
          type="button"
          className={classNames('timeline-bar__ready', { waiting })}
          disabled={!planning}
          onClick={onReady}
        >
          {waiting ? t('battle.waitingRival') : t('battle.ready')}
        </button>
      </div>
    </div>
  )
}
