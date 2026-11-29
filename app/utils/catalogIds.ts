import { DB } from '@neogroup/neorm'

/**
 * The numeric ids of a catalog that lives in the code (the cards, the card
 * backs): a table of `id` + `key` gives each entry a number, and the other
 * tables reference that number (a foreign key), never the key. Inside the app
 * an entry is always its key; the services translate at the database's edge.
 */
export interface CatalogIds {
  /** The numeric id of a key of the catalog. Fails for a key that is not in the table. */
  id(key: string): number
  /** The key of a numeric id; undefined for an id that is not in the table. */
  key(id: unknown): string | undefined
}

export interface Catalog {
  /**
   * Gives an id to every key of the catalog that has none yet; how many got
   * one. It only adds rows: an id never changes and never goes away (a key
   * that leaves the catalog keeps its row), so what references it stays
   * valid. A key added at the same time by somebody else is ignored (an
   * upsert that changes nothing).
   */
  sync(): Promise<number>
  /**
   * The ids, read once per process (the catalog does not change while it
   * runs). Should the table lack a key of the catalog, it syncs first.
   */
  get(): Promise<CatalogIds>
  /** Forgets the ids read (the tests recreate the database). */
  clear(): void
}

interface Maps {
  byKey: Map<string, number>
  byId: Map<number, string>
}

const BATCH = 200

/** `keys`: every key of the catalog. The missing ones get their ids sorted by key. */
export function catalogIds(table: string, keys: () => string[]): Catalog {
  let loading: Promise<Maps> | null = null
  const missing = (known: { has(key: string): boolean }): string[] =>
    keys()
      .filter((key) => !known.has(key))
      .sort()

  async function readMaps(): Promise<Maps> {
    const rows = await DB.table(table).select('id', 'key').get()
    const byKey = new Map<string, number>()
    const byId = new Map<number, string>()

    for (const row of rows) {
      byKey.set(String(row.key), Number(row.id))
      byId.set(Number(row.id), String(row.key))
    }

    return { byKey, byId }
  }

  async function sync(): Promise<number> {
    const existing = new Set((await DB.table(table).select('key').get()).map((row) => String(row.key)))
    const added = missing(existing)

    for (let start = 0; start < added.length; start += BATCH) {
      await DB.table(table).upsert(
        added.slice(start, start + BATCH).map((key) => ({ key })),
        'key',
        ['key']
      )
    }

    loading = null

    return added.length
  }

  async function load(): Promise<Maps> {
    const maps = await readMaps()

    if (missing(maps.byKey).length === 0) {
      return maps
    }

    await sync()

    return readMaps()
  }

  async function get(): Promise<CatalogIds> {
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
          throw new Error(`"${key}" has no id in the ${table} table.`)
        }

        return id
      },
      key(id: unknown): string | undefined {
        return id == null ? undefined : byId.get(Number(id))
      }
    }
  }

  return {
    sync,
    get,
    clear: () => {
      loading = null
    }
  }
}
