'use client'

import { useMemo, useState } from 'react'
import { CARD_FILES } from '@/app/(protected)/(cards)/cards/index.generated'
import CardView from '@/app/(protected)/(cards)/components/CardView'
import { cardGroup, CardGroupKind } from '@/app/(protected)/(cards)/utils/cardGroup'
import { HEROES } from '@/app/(protected)/(cards)/utils/catalog'
import { efficiency, suggestedCost } from '@/app/(protected)/(cards)/utils/score/cardScore'
import { scoreOf } from '@/app/(protected)/(cards)/utils/score/scores'
import CardFilters from '@/app/(protected)/(collection)/components/CardFilters'
import {
  CardFilter,
  EMPTY_FILTER,
  matchesFilter,
  matchesSearch,
  normalizeSearch
} from '@/app/(protected)/(collection)/utils/filters'
import { CardDefinition } from '@/app/(protected)/(engine)/models/CardDefinition'
import GoldAmount from '@/app/(protected)/(shop)/components/GoldAmount'
import { isBuyable, isSellable, sellPrice, shopPrice } from '@/app/(protected)/(shop)/utils/prices'

/** The groups of the catalog, in the order the page shows them (by who can use them). */
const GROUPS: { kind: CardGroupKind; title: string }[] = [
  { kind: 'hero', title: 'Heroes and signature cards' },
  { kind: 'neutral', title: 'Neutral' },
  { kind: 'side', title: 'Sides (Dawn and Eclipse)' },
  { kind: 'faction', title: 'Factions' }
]
/** Dev-only filter: the special kinds of cards players never own. */
const KINDS = {
  '': 'All kinds',
  playable: 'Playable',
  boss: 'Bosses',
  token: 'Tokens',
  reward: 'Rewards'
} as const

type Kind = keyof typeof KINDS

/** How the catalog is ordered: by group (who can use them), or in one list by gold price, by score or by score per Chronos. */
const SORTS = {
  group: 'By group',
  price: 'By gold price',
  score: 'By score',
  efficiency: 'By power for its cost'
} as const

type Sort = keyof typeof SORTS

function matchesKind(card: CardDefinition, kind: Kind): boolean {
  switch (kind) {
    case '':
      return true
    case 'playable':
      return !card.boss && !card.token
    default:
      return Boolean(card[kind])
  }
}

/** Power for its cost (heroes cost nothing: they have none). */
function efficiencyOf(card: CardDefinition): number | null {
  return card.type === 'hero' ? null : efficiency(scoreOf(card).total, card)
}

/** How fair a card is for its cost: too strong, a bit strong, fair, weak. */
function fairness(value: number | null): string {
  if (value == null) {
    return 'none'
  }

  if (value >= 1.4) {
    return 'strong'
  }

  if (value >= 1.15) {
    return 'high'
  }

  return value >= 0.75 ? 'fair' : 'weak'
}

/**
 * The internal score of a card (utils/score): its points, the cost its rarity asks for them, and, when tapped,
 * the points line by line.
 */
function CardScoreView({ card }: { card: CardDefinition }) {
  const score = scoreOf(card)
  const value = efficiencyOf(card)
  const suggested = card.type === 'hero' ? null : suggestedCost(score.total, card.rarity)

  return (
    <details className={`dev-cards__score dev-cards__score--${fairness(value)}`}>
      <summary>
        <strong>{Math.round(score.total)}</strong> pts
        {suggested != null && (
          <>
            {' · '}
            {card.cost}
            {suggested !== card.cost && ` → ${suggested}`} ⏳
          </>
        )}
        {value != null && ` · ×${value.toFixed(2)}`}
      </summary>
      <ul>
        {score.parts.map((part, index) => (
          <li key={index} title={part.label}>
            <span>{part.label}</span>
            <b>{part.points > 0 ? `+${part.points}` : part.points}</b>
          </li>
        ))}
      </ul>
    </details>
  )
}

/** What a copy of the card costs in the shop, in gold (and, on hover, what it sells for), or that it isn't sold. */
function GoldPrice({ card }: { card: CardDefinition }) {
  if (!isBuyable(card)) {
    return <b className="dev-cards__price dev-cards__price--none">Not sold</b>
  }

  return (
    <b className="dev-cards__price" title={isSellable(card) ? `Sells for ${sellPrice(card)}` : undefined}>
      <GoldAmount amount={shopPrice(card)} />
    </b>
  )
}

function CardFigure({ file, card }: { file: string; card: CardDefinition }) {
  return (
    <figure data-card-id={card.id}>
      <CardView card={card} />
      <figcaption>
        <GoldPrice card={card} />
        {file}
      </figcaption>
      <CardScoreView card={card} />
    </figure>
  )
}

/**
 * The whole catalog drawn with CardView, grouped by who can use them (their restriction), with the filters of
 * the collection (plus the file name in the search and the kind of card). Under each card, its price in gold, its file and its internal score
 * (utils/score) and the cost it should have for it at its rarity. A client component: the card definitions
 * carry their logic (functions), which can't cross from the server.
 */
export default function CardsCatalog() {
  const [filter, setFilter] = useState<CardFilter>(EMPTY_FILTER)
  const [kind, setKind] = useState<Kind>('')
  const [sort, setSort] = useState<Sort>('group')
  const files = useMemo(() => {
    const search = normalizeSearch(filter.search)

    return CARD_FILES.filter(
      ({ file, card }) =>
        matchesFilter(card, { ...filter, search: '' }, 1) &&
        matchesKind(card, kind) &&
        (matchesSearch(card, search) || normalizeSearch(file).includes(search))
    )
  }, [filter, kind])
  const sorted = useMemo(() => {
    if (sort === 'group') {
      return files
    }

    if (sort === 'price') {
      // Cheapest first (the cards the shop doesn't sell at the end), then by name.
      const price = (card: CardDefinition) => (isBuyable(card) ? shopPrice(card) : Infinity)

      return [...files].sort((a, b) => price(a.card) - price(b.card) || a.card.name.localeCompare(b.card.name))
    }

    const key = (card: CardDefinition) => (sort === 'score' ? scoreOf(card).total : (efficiencyOf(card) ?? -1))

    return [...files].sort((a, b) => key(b.card) - key(a.card))
  }, [files, sort])
  const filtered = files.length < CARD_FILES.length

  return (
    <>
      <div className="dev-cards__toolbar">
        <h1>Cards · {filtered ? `${files.length} / ${CARD_FILES.length}` : CARD_FILES.length}</h1>
        <CardFilters filter={filter} onChange={setFilter} heroes={HEROES.map((hero) => hero.id)} hide={['ownedOnly']} />
        <select className="dev-cards__kind" value={kind} onChange={(event) => setKind(event.target.value as Kind)}>
          {Object.entries(KINDS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <select className="dev-cards__kind" value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
          {Object.entries(SORTS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {(filter !== EMPTY_FILTER || kind !== '') && (
          <button
            type="button"
            className="dev-cards__clear"
            onClick={() => {
              setFilter(EMPTY_FILTER)
              setKind('')
            }}
          >
            Clear
          </button>
        )}
      </div>
      {files.length === 0 && <p className="dev-cards__empty">No card matches the filters.</p>}
      {sort === 'group' ? (
        GROUPS.map(({ kind: groupKind, title }) => {
          const group = files
            .filter(({ card }) => cardGroup(card).kind === groupKind)
            .sort((a, b) => cardGroup(a.card).name.localeCompare(cardGroup(b.card).name))

          return (
            group.length > 0 && (
              <section key={groupKind}>
                <h2>
                  {title} · {group.length}
                </h2>
                <div className="dev-cards__grid">
                  {group.map(({ file, card }) => (
                    <CardFigure key={card.id} file={file} card={card} />
                  ))}
                </div>
              </section>
            )
          )
        })
      ) : (
        <section>
          <h2>{SORTS[sort]}</h2>
          <div className="dev-cards__grid">
            {sorted.map(({ file, card }) => (
              <CardFigure key={card.id} file={file} card={card} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
