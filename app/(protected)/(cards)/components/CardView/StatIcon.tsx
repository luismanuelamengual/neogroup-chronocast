import { ReactNode } from 'react'
import { CardDefinition } from '@/app/(protected)/(engine)/models/CardDefinition'
import { Element } from '@/app/(protected)/(engine)/models/Element'
import { isRangedWeapon } from '@/app/(protected)/(engine)/models/Subtype'
import { Tribe } from '@/app/(protected)/(engine)/models/Tribe'

/**
 * The icons of a card's numbers: a drop of blood for the health, a shield for
 * the armor, an anvil for the durability (attacks or hits before the gear
 * breaks), a pocket watch for the Chronos and, for the attack, the kind of
 * damage it deals (a sword, claws, an arrow or its element). Each one is a
 * solid, bulky shape that holds the number, so it still reads on a card drawn
 * small on a phone. All drawn in a 40×40 box.
 */
export type AttackKind = Element | 'sword' | 'claws' | 'arrow'

/** The outline of every icon: the same dark ink as the card's borders. */
const INK = 'var(--color-outline)'
const STROKE = 2.2
/** Tribes that strike with claws and fangs instead of a blade. */
const CLAW_TRIBES: Tribe[] = ['beast', 'saurian', 'drake', 'horror']

/** The kind of damage of a card's attack: its element, or how it hits when it has none. */
export function attackKind(card: CardDefinition): AttackKind {
  const element = card.attackElement ?? card.element

  if (element && (card.type === 'ally' || card.type === 'weapon' || card.type === 'attachment')) {
    return element
  }

  if (isRangedWeapon(card) || card.keywords?.includes('ranged')) {
    return 'arrow'
  }

  if (card.tribe && CLAW_TRIBES.includes(card.tribe)) {
    return 'claws'
  }

  return 'sword'
}

/** The fill of the disc that holds the number of an attack of each kind. */
const ATTACK_COLORS: Record<AttackKind, string> = {
  sword: 'var(--color-attack)',
  claws: '#c2412d',
  arrow: '#d98a1c',
  fire: '#ff6a1a',
  ice: '#3fa9e6',
  lightning: '#3550c8',
  shadow: '#6b3fa0',
  light: '#f2b51c',
  time: '#8a5cff',
  acid: '#5aa82a',
  arcane: '#c13fd6',
  earth: '#9a6a3c',
  sonic: '#1fa39a',
  water: '#2f7fd8',
  wind: '#4fb3a0'
}
/** A soft shine on the upper left of a shape, so it looks round and not flat. */
const shine = (cx: number, cy: number, rx: number, ry: number) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="white" opacity="0.35" />
)
/** The disc that holds the number of most attacks. */
const disc = (color: string) => (
  <>
    <circle cx="20" cy="20" r="12.5" fill={color} stroke={INK} strokeWidth={STROKE} />
    {shine(16, 15, 5, 3)}
  </>
)
/** The emblem of each kind of attack, drawn behind (and around) its disc. */
const ATTACK_EMBLEMS: Record<AttackKind, () => ReactNode> = {
  // A blade from the lower left to the upper right: the hilt and the tip show around the disc.
  sword: () => (
    <g stroke={INK} strokeWidth={STROKE} strokeLinejoin="round">
      <path d="M33 3 L37 7 L16 28 L12 24 Z" fill="#e8edf5" />
      <path d="M7 21 L19 33" strokeWidth="5" strokeLinecap="round" />
      <path d="M7 21 L19 33" stroke="#f2c14e" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M11 29 L5 35" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M11 29 L5 35" stroke="#8a5a2b" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  // Three tearing slashes across.
  claws: () => (
    <g fill="#fff1e0" stroke={INK} strokeWidth="1.4" strokeLinejoin="round">
      <path d="M24 0 Q18 15 1 25 Q16 9 24 0 Z" />
      <path d="M33 2 Q26 20 3 35 Q22 14 33 2 Z" />
      <path d="M40 10 Q33 27 14 40 Q30 21 40 10 Z" />
    </g>
  ),
  // An arrow flying to the upper right.
  arrow: () => (
    <g stroke={INK} strokeWidth={STROKE} strokeLinejoin="round">
      <path d="M6 34 L33 7" strokeWidth="4.6" strokeLinecap="round" />
      <path d="M6 34 L33 7" stroke="#b07a3c" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M38 2 L36 13 L27 4 Z" fill="#e8edf5" />
      <path d="M8 26 L3 31 L4 37 L10 32 Z M14 32 L9 37 L3 36 L8 31 Z" fill="#f3f0e6" strokeWidth="1.6" />
    </g>
  ),
  // The disc is a flame itself (see attackShape).
  fire: () => null,
  // Six ice spikes.
  ice: () => (
    <g fill="#dff4ff" stroke={INK} strokeWidth="1.6" strokeLinejoin="round">
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d="M20 1 L23.5 9 L20 12 L16.5 9 Z" transform={`rotate(${i * 60} 20 20)`} />
      ))}
    </g>
  ),
  // A bolt that crosses the disc from top to bottom.
  lightning: () => (
    <path
      d="M25 0 L11 21 H18.5 L13 40 L30 16 H22.5 L29 0 Z"
      fill="#ffe14d"
      stroke={INK}
      strokeWidth={STROKE}
      strokeLinejoin="round"
    />
  ),
  // A dark moon behind, showing as a crescent.
  shadow: () => <circle cx="15.5" cy="15.5" r="14" fill="#241a3a" stroke={INK} strokeWidth={STROKE} />,
  // Twelve rays.
  light: () => (
    <g fill="#fff3b0" stroke={INK} strokeWidth="1.4" strokeLinejoin="round">
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M20 0.5 L22.6 8 H17.4 Z" transform={`rotate(${i * 30} 20 20)`} />
      ))}
    </g>
  ),
  // An hourglass: its two plates and posts show above and below the disc.
  time: () => (
    <g stroke={INK} strokeWidth={STROKE} strokeLinejoin="round">
      <path d="M10 3 L30 3 M10 37 L30 37" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M10 3 L30 3 M10 37 L30 37" stroke="#e0b25a" strokeWidth="3" strokeLinecap="round" />
      <path d="M13 5 Q13 14 20 20 Q27 14 27 5 Z M13 35 Q13 26 20 20 Q27 26 27 35 Z" fill="#fde9b8" />
    </g>
  ),
  // Drips running down and bubbles rising.
  acid: () => (
    <g fill="#b6f05a" stroke={INK} strokeWidth="1.6">
      <path d="M12 26 Q12 34 14 38 Q16 34 16 26 Z" />
      <path d="M22 28 Q22 36 24.5 39.5 Q27 36 27 28 Z" />
      <circle cx="31" cy="7" r="3" />
      <circle cx="36" cy="13" r="2" />
    </g>
  ),
  // A four-pointed star.
  arcane: () => (
    <path
      d="M20 0 L24 16 L40 20 L24 24 L20 40 L16 24 L0 20 L16 16 Z"
      fill="#f3c6ff"
      stroke={INK}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  ),
  // The disc is a rock itself (see attackShape).
  earth: () => null,
  // Sound waves on both sides.
  sonic: () => (
    <g fill="none" stroke={INK} strokeLinecap="round">
      <path d="M5 11 Q0 20 5 29 M34 11 Q40 20 35 29" strokeWidth="5" />
      <path d="M5 11 Q0 20 5 29 M34 11 Q40 20 35 29" stroke="#bff3ee" strokeWidth="2.4" />
    </g>
  ),
  // A wave rising under the disc.
  water: () => (
    <path
      d="M1 30 Q6 23 11 29 Q15 34 20 29 Q25 24 29 29 Q33 34 39 27 L39 38 L1 38 Z"
      fill="#bfe3ff"
      stroke={INK}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  ),
  // Two gusts curling around the disc.
  wind: () => (
    <g fill="none" stroke={INK} strokeLinecap="round">
      <path d="M4 14 Q4 3 16 3 Q24 3 24 9 M36 26 Q36 37 24 37 Q16 37 16 31" strokeWidth="5" />
      <path d="M4 14 Q4 3 16 3 Q24 3 24 9 M36 26 Q36 37 24 37 Q16 37 16 31" stroke="#d8fff4" strokeWidth="2.4" />
    </g>
  )
}

/** The shape that holds the number of an attack: a disc with its emblem, or a flame or a rock. */
function attackShape(kind: AttackKind): ReactNode {
  const color = ATTACK_COLORS[kind]

  if (kind === 'fire') {
    return (
      <>
        <path
          d="M20 1 C24 8 34 13 34 25 C34 33 28 39 20 39 C12 39 6 33 6 25 C6 19 10 16 11 10 C14 13 15 16 16 18 C17 12 18 6 20 1 Z"
          fill={color}
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M20 22 C23 26 26 28 26 32 C26 36 23 38 20 38 C17 38 14 36 14 32 C14 28 18 26 20 22 Z" fill="#ffd23f" />
      </>
    )
  }

  if (kind === 'earth') {
    return (
      <>
        <path
          d="M12 4 L27 3 L36 11 L38 26 L29 37 L12 37 L3 28 L4 12 Z"
          fill={color}
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M12 4 L27 3 L22 10 L9 11 Z" fill="white" opacity="0.3" />
      </>
    )
  }

  return (
    <>
      {/* A little bigger than the box: the emblem shows around the disc even on a small card. */}
      <g transform="translate(20 20) scale(1.25) translate(-20 -20)">{ATTACK_EMBLEMS[kind]()}</g>
      {disc(color)}
    </>
  )
}

export type StatKind = 'attack' | 'health' | 'armor' | 'durability' | 'cost'

/** The shape of each number but the attack. */
const STAT_SHAPES: Record<Exclude<StatKind, 'attack'>, () => ReactNode> = {
  // A drop of blood.
  health: () => (
    <>
      <path
        d="M20 2 C20 2 6 17 6 26 A14 13 0 0 0 34 26 C34 17 20 2 20 2 Z"
        fill="var(--color-health)"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      {shine(13.5, 22, 3, 5)}
    </>
  ),
  // A shield.
  armor: () => (
    <>
      <path
        d="M20 2 L35 7 V18 C35 28 28 35 20 38.5 C12 35 5 28 5 18 V7 Z"
        fill="var(--color-armor)"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <path d="M20 5 L32 9 V18 C32 26 27 32 20 35 Z" fill="black" opacity="0.15" />
      {shine(13, 12, 4, 3)}
    </>
  ),
  // An anvil: how much the gear lasts before it breaks.
  durability: () => (
    <>
      <path
        d="M2 8 H33 C36 8 38 10 38 13 H31 C29 13 28 15 28 17 V22 C28 24 26 25 25 25 V29 H31 L33 36 H7 L9 29 H15 V25 C13 25 11 23 11 21 V16 C6 16 2 12 2 8 Z"
        fill="#6e6a86"
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <path d="M4 9.5 H33 C35 9.5 36 10.5 36.5 11.5 H11 C7 11.5 5 10.5 4 9.5 Z" fill="white" opacity="0.4" />
    </>
  ),
  // A pocket watch: the Chronos that a card costs.
  cost: () => (
    <>
      <rect x="34" y="16.5" width="5" height="7" rx="1.5" fill="#e0b25a" stroke={INK} strokeWidth="1.8" />
      <circle cx="19" cy="20" r="17" fill="var(--color-chronos)" stroke={INK} strokeWidth={STROKE} />
      <circle cx="19" cy="20" r="13.5" fill="none" stroke="#e8dcff" strokeWidth="1" opacity="0.7" />
      <g stroke="#f4eeff" strokeWidth="1.8" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="19" y1="4.5" x2="19" y2={i % 3 === 0 ? 7.5 : 6.2} transform={`rotate(${i * 30} 19 20)`} />
        ))}
      </g>
      {shine(13, 11, 5, 3)}
    </>
  )
}

interface StatIconProps {
  kind: StatKind
  value: number
  /** The kind of damage of an attack (default: a sword). */
  attack?: AttackKind
  className?: string
  title?: string
}

/** A number of a card over its icon. */
export default function StatIcon({ kind, value, attack = 'sword', className, title }: StatIconProps) {
  const variant = kind === 'attack' ? attack : kind

  return (
    <span
      className={`card-view__stat card-view__stat--${kind} card-view__stat--${variant} ${className ?? ''}`}
      data-digits={String(Math.abs(value)).length + (value < 0 ? 1 : 0)}
      title={title}
    >
      <svg viewBox="0 0 40 40" aria-hidden="true">
        {kind === 'attack' ? attackShape(attack) : STAT_SHAPES[kind]()}
      </svg>
      <span className="card-view__stat-value">{value}</span>
    </span>
  )
}
