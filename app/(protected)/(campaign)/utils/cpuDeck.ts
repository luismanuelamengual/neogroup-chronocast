import { DeckList } from '@/app/(protected)/(engine)/models/DeckList'

/** A deck from a list of [cardId, copies]. */
export function listDeck(heroId: string, list: [string, number][]): DeckList {
  return { heroId, cards: list.flatMap(([cardId, count]) => Array.from({ length: count }, () => cardId)) }
}
