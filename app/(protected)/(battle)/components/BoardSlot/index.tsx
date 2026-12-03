'use client'

import './index.scss'
import classNames from 'classnames'
import { CSSProperties, ReactNode } from 'react'
import { SlotEffects } from '@/app/(protected)/(battle)/utils/effects'
import { ELEMENT_COLORS, KEYWORD_ICONS } from '@/app/(protected)/(battle)/utils/icons'

export type SlotHighlight = 'attack' | 'move' | 'summon' | 'target' | null

interface BoardSlotProps {
  children?: ReactNode
  /** Shown when the slot is empty. */
  label?: string
  highlight?: SlotHighlight
  selected?: boolean
  /** The ally already acted this phase (attacked or used its ability): drawn translucent. */
  exhausted?: boolean
  /** A flying ally that the attack being aimed can't reach: the slot can still be chosen, but the card shows it won't take the hit. */
  unreachable?: boolean
  effects?: SlotEffects
  /** Changes with each moment of the resolution, so the animations replay. */
  frameKey?: number
  /** Which way an attack lunges. */
  side: 'top' | 'bottom'
  /** Which place of the board it is ("a:2", "b:hero"), for the arrows of the attacks. */
  slotKey?: string
  className?: string
  onClick?: () => void
}

/** A place on the board (an ally slot or the hero): highlights, selection and the animations of the resolution. */
export default function BoardSlot({
  children,
  label,
  highlight,
  selected,
  exhausted,
  unreachable,
  effects,
  frameKey,
  side,
  slotKey,
  className,
  onClick
}: BoardSlotProps) {
  return (
    <button
      type="button"
      className={classNames('board-slot', `side-${side}`, className, highlight && `highlight-${highlight}`, {
        selected,
        exhausted,
        unreachable,
        empty: !children
      })}
      data-slot={slotKey}
      onClick={onClick}
    >
      <span
        key={frameKey}
        className={classNames('board-slot__body', {
          attacking: effects?.attacking,
          hit: effects?.hit,
          summoned: effects?.summoned,
          moved: !!effects?.shift
        })}
        style={effects?.shift ? ({ '--shift': effects.shift } as CSSProperties) : undefined}
      >
        {children ?? <span className="board-slot__label">{label}</span>}
      </span>
      {unreachable && (
        <span className="board-slot__unreachable" aria-hidden="true">
          {KEYWORD_ICONS.flying}
        </span>
      )}
      {effects?.dying && <span key={`poof-${frameKey}`} className="board-slot__poof" aria-hidden="true" />}
      {effects?.flash && (
        <span
          key={`flash-${frameKey}`}
          className="board-slot__flash"
          style={{ '--flash': ELEMENT_COLORS[effects.flash] } as CSSProperties}
          aria-hidden="true"
        />
      )}
      {effects?.bursts.map((burst) => (
        <span key={`${burst}-${frameKey}`} className={`board-slot__burst burst-${burst}`} aria-hidden="true" />
      ))}
      {effects?.floats.map((float, index) => (
        <span
          key={`${frameKey}-${index}`}
          className={`board-slot__float tone-${float.tone}`}
          style={{ animationDelay: `${index * 180}ms` }}
        >
          {float.text}
        </span>
      ))}
    </button>
  )
}
