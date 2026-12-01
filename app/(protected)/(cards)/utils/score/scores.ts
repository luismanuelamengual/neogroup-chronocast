import { ALL_CARDS } from '@/app/(protected)/(cards)/utils/catalog'
import { CardScore, cardScore } from '@/app/(protected)/(cards)/utils/score/cardScore'
import { CardDefinition } from '@/app/(protected)/(engine)/models/CardDefinition'

const TOKENS = new Map(
  ALL_CARDS.filter((card) => card.token && card.type === 'ally').map((card) => [card.name.toLowerCase(), card])
)
const findToken = (name: string) => TOKENS.get(name) ?? TOKENS.get(`${name}s`)
const CACHE = new Map<string, CardScore>()

/** The score of a card of the catalog (the tokens it summons are looked up by name), computed once. */
export function scoreOf(card: CardDefinition): CardScore {
  let score = CACHE.get(card.id)

  if (!score) {
    score = cardScore(card, findToken)
    CACHE.set(card.id, score)
  }

  return score
}
