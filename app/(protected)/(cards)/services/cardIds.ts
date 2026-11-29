import { CARD_BACKS } from '@/app/(protected)/(cards)/data/cardBacks'
import { ALL_CARDS } from '@/app/(protected)/(cards)/utils/catalog'
import { CatalogIds, catalogIds } from '@/app/utils/catalogIds'

/**
 * The numeric ids of the cards (`cards`) and of the card backs (`card_backs`),
 * which the other tables reference (app/utils/catalogIds.ts). Both catalogs
 * live in the code: every card of cards/ (bosses, tokens and retired cards
 * included) and every back of data/cardBacks.ts (`default` included).
 */
export type CardIds = CatalogIds

const cards = catalogIds('cards', () => ALL_CARDS.map((card) => card.id))
const cardBacks = catalogIds('card_backs', () => CARD_BACKS.map((back) => back.id))

export const getCardIds = cards.get
export const getCardBackIds = cardBacks.get

/** Gives their ids to the cards and card backs that have none (after every `yarn db:migrate`). */
export async function syncCards(): Promise<{ cards: number; cardBacks: number }> {
  return { cards: await cards.sync(), cardBacks: await cardBacks.sync() }
}

/** Forgets the ids read (the tests recreate the database). */
export function clearCardIds(): void {
  cards.clear()
  cardBacks.clear()
}
