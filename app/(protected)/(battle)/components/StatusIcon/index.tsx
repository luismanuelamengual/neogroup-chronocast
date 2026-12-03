import { ReactNode } from 'react'
import { Keyword } from '@/app/(protected)/(engine)/models/Keyword'
import { BoonKind } from '@/app/(protected)/(engine)/models/MatchState'

/** A lasting state of an ally or a hero shown on the board (`utils/status.ts`). */
export type StatusMark =
  | 'freeze'
  | 'stun'
  | 'doom'
  | 'burn'
  | 'poison'
  | 'prey'
  | 'disarm'
  | 'silence'
  | 'veil'
  | 'contract'
  | 'fresh'
  | BoonKind

export type IconName = StatusMark | Keyword

/**
 * Small one-color icons of the states and keywords on the board, drawn in a
 * 16×16 box with `currentColor`: they take the color of the chip or strip that
 * holds them, and stay sharp at the 9 to 14 px a card on a phone allows (the
 * emojis looked different on each phone and turned into blots that small).
 */
const LINE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
} as const
const SOLID = { fill: 'currentColor' } as const
const ICONS: Record<IconName, () => ReactNode> = {
  // ─── States ───
  poison: () => <path {...SOLID} d="M8 1.2S3.2 6.8 3.2 10a4.8 4.8 0 0 0 9.6 0C12.8 6.8 8 1.2 8 1.2Z" />,
  burn: () => (
    <path
      {...SOLID}
      d="M8 .8c.6 3.1 4.3 4.6 4.3 8.8a4.3 4.3 0 0 1-8.6 0c0-2.1 1.2-3.3 2.1-4.2.2 1.4 1 2.1 1.7 2.3C8.8 5.6 7.4 3.6 8 .8Z"
    />
  ),
  freeze: () => (
    <path {...LINE} d="M8 1.5v13M2.4 4.8l11.2 6.4M2.4 11.2l11.2-6.4M6.3 2.6 8 4l1.7-1.4M6.3 13.4 8 12l1.7 1.4" />
  ),
  stun: () => (
    <path {...LINE} d="M8.6 8.3a1 1 0 1 1 .3-1.6 2.5 2.5 0 0 1-3 3.4A3.7 3.7 0 0 1 4.4 4a5 5 0 0 1 8.3 2.9" />
  ),
  doom: () => (
    <path {...LINE} d="M4 1.8h8M4 14.2h8M5 1.8c0 3.2 6 3.2 6 6.2s-6 3-6 6.2M11 1.8c0 3.2-6 3.2-6 6.2s6 3 6 6.2" />
  ),
  prey: () => (
    <g {...LINE}>
      <circle cx="8" cy="8" r="5.4" />
      <circle cx="8" cy="8" r="1.6" {...SOLID} stroke="none" />
      <path d="M8 .8v2.6M8 12.6v2.6M.8 8h2.6M12.6 8h2.6" />
    </g>
  ),
  disarm: () => <path {...LINE} d="M3 13 10.5 5.5M10 2.6h3.4V6M2.2 2.2l11.6 11.6" />,
  silence: () => <path {...LINE} d="M2.5 3.5h11v7H8l-3 2.6v-2.6H2.5ZM2 14 14 2" />,
  veil: () => <path {...LINE} d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8ZM3 3l10 10" />,
  contract: () => (
    <path
      {...LINE}
      d="M5 2.2h7.6v9.3a2 2 0 0 1-2 2H4.2a1.6 1.6 0 0 1-1.6-1.6v-.8H10M5 2.2a1.6 1.6 0 0 0-1.6 1.6v7M6.6 5.5h3.6M6.6 8h3.6"
    />
  ),
  fresh: () => (
    <text x="8" y="12.4" textAnchor="middle" fontSize="11" fontWeight="800" fill="currentColor">
      Zz
    </text>
  ),
  guard: () => <path {...LINE} d="M8 1.5l5 2v4c0 3.5-2.5 5.8-5 7-2.5-1.2-5-3.5-5-7v-4ZM5.5 8h5" />,
  empower: () => <path {...LINE} d="M3 13 10 6M9.2 3h3.8v3.8M8 14.5h6.5M11.2 11.3v6" />,
  allyDiscount: () => <path {...LINE} d="M2 8.5 8.5 2H14v5.5L7.5 14ZM11 5h.01" />,

  // ─── Keywords ───
  guardian: () => <path {...SOLID} d="M8 1l6 2.3v4.4c0 4-2.9 6.5-6 7.8-3.1-1.3-6-3.8-6-7.8V3.3Z" />,
  quick: () => <path {...LINE} d="M2.5 3.5 7 8l-4.5 4.5M8.5 3.5 13 8l-4.5 4.5" />,
  charge: () => <path {...SOLID} d="M9.5.8 3 9.2h4.2L6.3 15.2 13 6.6H8.8Z" />,
  ranged: () => <path {...LINE} d="M4 1.8c5 2 5 10.4 0 12.4M4 1.8v12.4M2 8h11.5M11 5.5 13.5 8 11 10.5" />,
  agile: () => <path {...LINE} d="M2 6h10l-2.5-2.5M14 10H4l2.5 2.5" />,
  flying: () => <path {...SOLID} d="M1 12.5c4.2 0 8.2-2.2 11.2-8.5 1.7 4.3.5 8-3.2 10-2.2.9-5.2.5-8-1.5Z" />,
  stealth: () => <path {...LINE} d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8ZM3 3l10 10" />,
  frenzy: () => <path {...LINE} d="M3 2.5v7M8 2.5v7M13 2.5v7M3 13.2v.3M8 13.2v.3M13 13.2v.3" />,
  lifesteal: () => (
    <g>
      <path {...SOLID} d="M6.5 1.5S2.5 6.2 2.5 9a4 4 0 0 0 8 0c0-2.8-4-7.5-4-7.5Z" />
      <path {...LINE} d="M12.5 9.5v5M10 12h5" />
    </g>
  ),
  shield: () => (
    <g {...LINE}>
      <circle cx="8" cy="8" r="6.2" />
      <path d="M5 6.2A3.2 3.2 0 0 1 7.6 4.3" />
    </g>
  ),
  thorns: () => <path {...LINE} d="M1.5 13.8 4.8 3l3.2 10.8L11.2 3l3.3 10.8" />,
  retaliate: () => <path {...LINE} d="M6 3 2.5 6.5 6 10M2.5 6.5h7a4 4 0 0 1 0 8H7" />,
  cleave: () => <path {...LINE} d="M3 14 10 7M7.8 2.2c3.5-.6 6.2 2.2 5.8 5.8L8.5 4.7Z" />,
  echo: () => <path {...LINE} d="M12.5 6A5 5 0 0 0 3.3 5M3 2v3.2h3.2M3.5 10A5 5 0 0 0 12.7 11M13 14v-3.2H9.8" />,
  resurge: () => <path {...LINE} d="M8 13V3M4 7l4-4 4 4M3 14.5h10" />,
  unique: () => <path {...SOLID} d="M8 1.2l2 4.3 4.7.6-3.4 3.2.9 4.7L8 11.7 3.8 14l.9-4.7L1.3 6.1 6 5.5Z" />
}

interface StatusIconProps {
  name: IconName
  className?: string
}

export default function StatusIcon({ name, className }: StatusIconProps) {
  const draw = ICONS[name]

  return (
    <svg className={className} viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true" focusable="false">
      {draw?.()}
    </svg>
  )
}
