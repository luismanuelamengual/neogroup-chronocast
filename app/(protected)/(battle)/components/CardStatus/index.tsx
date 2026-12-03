import './index.scss'
import { CSSProperties } from 'react'
import StatusIcon from '@/app/(protected)/(battle)/components/StatusIcon'
import { CardStatus as Status, StatusChip as Chip, visibleChips } from '@/app/(protected)/(battle)/utils/status'

/** The classes a card on the board takes for its states: its overlay and the frames of its keywords. */
export function statusClasses(status: Status): string[] {
  return [
    status.overlay ? `status-${status.overlay}` : '',
    ...status.frames.map((frame) => `frame-${frame}`),
    status.prey ? 'status-prey' : ''
  ].filter(Boolean)
}

/**
 * The thorns of a card with `thorns`: a bramble around its edge, with curved thorns pointing out (drawn in the
 * card's own 100×140 box, so they keep their place at any size).
 */
const THORNS: { x: number; y: number; nx: number; ny: number }[] = [
  ...[22, 50, 78].map((x) => ({ x, y: 0, nx: 0, ny: -1 })),
  ...[22, 50, 78].map((x) => ({ x, y: 140, nx: 0, ny: 1 })),
  ...[42, 70, 98].map((y) => ({ x: 0, y, nx: -1, ny: 0 })),
  ...[30, 58, 86, 114].map((y) => ({ x: 100, y, nx: 1, ny: 0 }))
]

/** A curved thorn growing out of the bramble at (x, y) towards (nx, ny), its tip bent to one side. */
function thornPath({ x, y, nx, ny }: (typeof THORNS)[number]): string {
  // The tangent along the edge, so every thorn bends the same way around the card.
  const tx = -ny
  const ty = nx
  const at = (along: number, out: number) => `${x + tx * along + nx * out} ${y + ty * along + ny * out}`

  return `M${at(-4.5, 0)} Q${at(0, 5)} ${at(4, 11)} Q${at(2, 4)} ${at(4.5, 0)}Z`
}

function ThornFrame() {
  return (
    <svg className="card-status__thorns" viewBox="-10 -10 120 160" preserveAspectRatio="none">
      <rect className="vine-outline" x="0" y="0" width="100" height="140" rx="7" />
      <rect className="vine" x="0" y="0" width="100" height="140" rx="7" />
      <rect className="vine-light" x="0" y="0" width="100" height="140" rx="7" />
      {THORNS.map((thorn) => (
        <path key={`${thorn.x}-${thorn.y}`} className="thorn" d={thornPath(thorn)} />
      ))}
    </svg>
  )
}

/** A state's chip: its icon in its color, with what is left of it (also the legend of the help page). */
export function StatusChip({ mark, count, extra }: Chip) {
  return (
    <span className={`card-status__chip chip-${mark}`}>
      <StatusIcon name={mark} />
      {count !== undefined && count > 0 && <b>{count}</b>}
      {extra && <small>{extra}</small>}
    </span>
  )
}

interface CardStatusProps {
  status: Status
}

/**
 * The states of an ally or a hero drawn over its MiniCard (which takes `statusClasses`): the overlay of the most
 * serious one, the decorations of its keyword frames, the strip of keywords and the rail of chips with counters.
 */
export default function CardStatus({ status }: CardStatusProps) {
  const { chips, more } = visibleChips(status.chips)

  return (
    <>
      {status.overlay && (
        <span
          className={`card-status card-status--${status.overlay}`}
          style={{ '--level': status.poisonLevel } as CSSProperties}
          aria-hidden="true"
        >
          {status.overlay === 'poison' && (
            <>
              <i className="bubble" />
              <i className="bubble" />
              <i className="bubble" />
            </>
          )}
          {status.overlay === 'burn' && (
            <>
              <i className="flame" />
              <i className="flame" />
              <i className="flame" />
            </>
          )}
        </span>
      )}
      {status.frames.includes('stealth') && <span className="card-status card-status--mist" aria-hidden="true" />}
      {/* Behind the card (the flier's MiniCard is lifted, so it holds them as its own layer). */}
      {status.frames.includes('flying') && (
        <>
          <span className="card-status__wing left" aria-hidden="true">
            <StatusIcon name="flying" />
          </span>
          <span className="card-status__wing right" aria-hidden="true">
            <StatusIcon name="flying" />
          </span>
          <span className="card-status__shadow" aria-hidden="true" />
        </>
      )}
      <span className="card-status__over" aria-hidden="true">
        {status.overlay === 'stun' && (
          <span className="card-status__stars">
            <i />
            <i />
            <i />
          </span>
        )}
        {status.prey && (
          <span className="card-status__crosshair">
            <i />
            <i />
            <i />
            <i />
          </span>
        )}
        {status.frames.includes('shield') && <span className="card-status__bubble" />}
        {status.frames.includes('thorns') && <ThornFrame />}
        {status.frames.includes('guardian') && (
          <span className="card-status__guardian">
            <StatusIcon name="guardian" />
          </span>
        )}
      </span>
      {status.keywords.length > 0 && (
        <span className="card-status__keywords">
          {status.keywords.map((mark) => (
            <span key={mark.keyword} className={mark.off ? 'off' : undefined}>
              <StatusIcon name={mark.keyword} />
              {mark.count !== undefined && <b>{mark.count}</b>}
            </span>
          ))}
        </span>
      )}
      {chips.length > 0 && (
        <span className="card-status__rail">
          {chips.map((chip) => (
            <StatusChip key={chip.mark} {...chip} />
          ))}
          {more > 0 && <span className="card-status__chip chip-more">+{more}</span>}
        </span>
      )}
    </>
  )
}
