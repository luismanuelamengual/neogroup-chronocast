import { ReactNode } from 'react'
import { useCardArt } from '@/app/(protected)/(cards)/stores/cardArt'
import { CardDefinition } from '@/app/(protected)/(engine)/models/CardDefinition'
import { Faction } from '@/app/(protected)/(engine)/models/Faction'
import { getCard, hasCard } from '@/app/(protected)/(engine)/utils/registry'
import { Translator } from '@/app/i18n/translate'

/** The outline of every emblem: the same dark ink as the card's borders. */
const INK = 'var(--color-outline)'
/** The emblem of each faction: a white glyph drawn in a 24×24 box. */
const FACTION_GLYPHS: Record<Faction, ReactNode> = {
  // Two fangs.
  primal: <path d="M5 3 C13 5 17 11 15 21 C11 15 7 10 5 3 Z M19 3 C20 8 20 12 17 16 C17 11 18 7 19 3 Z" />,
  // A crested helmet.
  bronze: (
    <path d="M12 2 C17 2 20 6 20 11 V20 H16 V14 H14 V21 H10 V14 H8 V20 H4 V11 C4 6 7 2 12 2 Z M11 0.5 H13 V3 H11 Z" />
  ),
  // A four-pointed star around an eye.
  arcane: <path d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z" />,
  // A gear.
  clockwork: (
    <path
      fillRule="evenodd"
      d="M10.5 1 H13.5 L14 4 L16.5 5 L19 3.2 L20.8 5 L19 7.5 L20 10 L23 10.5 V13.5 L20 14 L19 16.5 L20.8 19 L19 20.8 L16.5 19 L14 20 L13.5 23 H10.5 L10 20 L7.5 19 L5 20.8 L3.2 19 L5 16.5 L4 14 L1 13.5 V10.5 L4 10 L5 7.5 L3.2 5 L5 3.2 L7.5 5 L10 4 Z M12 8 A4 4 0 1 0 12.01 8 Z"
    />
  ),
  // A chip with its pins.
  neon: (
    <path
      fillRule="evenodd"
      d="M6 6 H18 V18 H6 Z M9.5 9.5 V14.5 H14.5 V9.5 Z M8 2 H10 V5 H8 Z M14 2 H16 V5 H14 Z M8 19 H10 V22 H8 Z M14 19 H16 V22 H14 Z M2 8 H5 V10 H2 Z M2 14 H5 V16 H2 Z M19 8 H22 V10 H19 Z M19 14 H22 V16 H19 Z"
    />
  ),
  // A vortex.
  void: (
    <path d="M12 2 C18 2 22 6 22 11 C22 15 19 18 15 18 C12 18 10 16 10 13.5 C10 11.5 11.5 10 13.5 10 C15 10 16 11 16 12.3 C14.5 11.8 13 12.5 13 14 C13 15.5 14.5 16 15.5 16 C18.5 16 20 13.5 20 11 C20 7 16.5 4 12 4 C7 4 3.5 8 3.5 13 C3.5 17.5 7 21 11.5 21.5 C6 22 1.5 18 1.5 12.5 C1.5 6.5 6.5 2 12 2 Z" />
  ),
  // A compass rose: the Wanderers.
  neutral: <path d="M12 1 L14 10 L23 12 L14 14 L12 23 L10 14 L1 12 L10 10 Z" />
}

/** A tile with the emblem of a faction that can use the card. */
function FactionTile({ faction, t }: { faction: Faction; t: Translator }) {
  return (
    <span className={`card-view__restriction faction-${faction}`} title={t(`game.factions.${faction}`)}>
      <svg viewBox="0 0 24 24" role="img" aria-label={t(`game.factions.${faction}`)}>
        <g fill="white" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" paintOrder="stroke">
          {FACTION_GLYPHS[faction]}
        </g>
      </svg>
    </span>
  )
}

/** A tile with the portrait of the only hero that can use the card (its signature cards). */
function HeroTile({ heroId }: { heroId: string }) {
  const art = useCardArt(heroId, true)
  const hero = hasCard(heroId) ? getCard(heroId) : undefined

  return (
    <span
      className={`card-view__restriction card-view__restriction--hero faction-${hero?.faction ?? 'neutral'}`}
      title={hero?.name}
    >
      {art ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={art} alt={hero?.name ?? ''} loading="lazy" decoding="async" />
      ) : (
        <span>👑</span>
      )}
    </span>
  )
}

/**
 * Who can have the card in their deck, at the top right corner: the portrait of its hero for a signature
 * card, the emblems of its factions otherwise (one tile under the other). Nothing for a hero or a card any
 * hero can use; its side is on the type line.
 */
export default function RestrictionBadges({ card, t }: { card: CardDefinition; t: Translator }) {
  if (card.type === 'hero') {
    return null
  }

  const heroes = card.restriction.heroes ?? []
  const factions = card.restriction.factions ?? []

  if (!heroes.length && !factions.length) {
    return null
  }

  return (
    <div className="card-view__restrictions">
      {heroes.length
        ? heroes.slice(0, 3).map((heroId) => <HeroTile key={heroId} heroId={heroId} />)
        : factions.slice(0, 3).map((faction) => <FactionTile key={faction} faction={faction} t={t} />)}
    </div>
  )
}
