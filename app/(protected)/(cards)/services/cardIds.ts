import { DB } from '@neogroup/neorm'
import { ALL_CARDS } from '@/app/(protected)/(cards)/utils/catalog'

/**
 * The numeric ids of the cards (the `cards` table). The catalog lives in the
 * code and a card is known there by its key (its id in the code, the name of
 * its file); the database knows it by a number that the other tables
 * reference. This module translates between the two at the edge of the
 * services: inside the app a card is always its key.
 */
export interface CardIds {
  /** The numeric id of a card of the catalog. Fails for a key that is not in `cards`. */
  id(key: string): number
  /** The key of a numeric id; undefined for an id that is not in `cards`. */
  key(id: unknown): string | undefined
}

interface Maps {
  byKey: Map<string, number>
  byId: Map<number, string>
}

let loading: Promise<Maps> | null = null

async function readMaps(): Promise<Maps> {
  const rows = await DB.table('cards').select('id', 'key').get()
  const byKey = new Map<string, number>()
  const byId = new Map<number, string>()

  for (const row of rows) {
    byKey.set(String(row.key), Number(row.id))
    byId.set(Number(row.id), String(row.key))
  }

  return { byKey, byId }
}

/** The keys of the catalog that have no row in `cards`, sorted (the order they get their ids in). */
function missingKeys(known: Set<string> | Map<string, number>): string[] {
  return ALL_CARDS.map((card) => card.id)
    .filter((key) => !known.has(key))
    .sort()
}

/**
 * Gives an id to every card of the catalog that has none yet; how many got
 * one. It only adds rows: an id never changes and never goes away, so what
 * references it stays valid. Runs after every `yarn db:migrate` (the deploy
 * included) and in the tests; the app also runs it the first time it reads
 * the ids, should the catalog have a card the table lacks. A key added at the
 * same time by somebody else is ignored (an upsert that changes nothing).
 */
export async function syncCards(): Promise<number> {
  const existing = new Set((await DB.table('cards').select('key').get()).map((row) => String(row.key)))
  const missing = missingKeys(existing)

  for (let start = 0; start < missing.length; start += 200) {
    await DB.table('cards').upsert(
      missing.slice(start, start + 200).map((key) => ({ key })),
      'key',
      ['key']
    )
  }

  loading = null

  return missing.length
}

async function load(): Promise<Maps> {
  const maps = await readMaps()

  if (missingKeys(maps.byKey).length === 0) {
    return maps
  }

  await syncCards()

  return readMaps()
}

/** The ids of the cards, read once per process (the catalog does not change while it runs). */
export async function getCardIds(): Promise<CardIds> {
  if (!loading) {
    loading = load().catch((error) => {
      loading = null
      throw error
    })
  }

  const { byKey, byId } = await loading

  return {
    id(key: string): number {
      const id = byKey.get(key)

      if (id == null) {
        throw new Error(`The card "${key}" has no id in the cards table.`)
      }

      return id
    },
    key(id: unknown): string | undefined {
      return id == null ? undefined : byId.get(Number(id))
    }
  }
}

/** Forgets the ids read (the tests recreate the database). */
export function clearCardIds(): void {
  loading = null
}
