import { DB } from '@neogroup/neorm'
import { PRESTIGE_WINDOW, SEARCH_TIMEOUT_MS } from '@/app/(protected)/(pvp)/data/pvp'
import { SearchStatus } from '@/app/(protected)/(pvp)/models/MatchView'
import { findMatch, MatchRow, parseMatch, saveMatch } from '@/app/(protected)/(pvp)/services/matchRows'
import { activeMatchId, closeOtherRooms, createRoom, joinRoom } from '@/app/(protected)/(pvp)/services/rooms'
import { ApiException } from '@/app/models/ApiException'

/** How far apart in Prestige two players may be after searching this long (it widens with the time). */
export function prestigeWindow(elapsedMs: number): number {
  const steps = Math.floor(Math.max(0, elapsedMs) / PRESTIGE_WINDOW.stepMs)

  return PRESTIGE_WINDOW.start + steps * PRESTIGE_WINDOW.step
}

/** When the search of a waiting room started (its room expires when the search times out). */
const startOf = (room: MatchRow) => (room.expiresAt ?? 0) - SEARCH_TIMEOUT_MS

async function ratingsOf(ids: number[]): Promise<Map<number, number>> {
  const users = await DB.table('users').whereIn('id', ids).get()

  return new Map(users.map((user) => [Number(user.id), Number(user.rating ?? 1200)]))
}

/** The waiting room of a player (its search ticket), if it has one: the oldest, when there are several. */
async function searchOf(userId: number): Promise<MatchRow | null> {
  const rows = (await DB.table('matches').where('status', 'waiting').where('playerA', userId).get()).map(parseMatch)

  return rows.length > 0 ? rows.reduce((oldest, room) => (room.id < oldest.id ? room : oldest)) : null
}

/**
 * Automatic matchmaking (POST /api/searchMatch, called again every few
 * seconds while the "searching" screen is up). The first call opens a waiting
 * room for the player; every call looks for another player searching whose
 * Prestige is close enough: the window starts narrow and widens with the time
 * the longer of both has been waiting. Of each pair, the one who started
 * searching later takes the seat of the other, so they never pair twice.
 * After SEARCH_TIMEOUT_MS without a rival the search closes.
 */
export async function searchMatch(userId: number, deckId: number, now: number = Date.now()): Promise<SearchStatus> {
  const active = await activeMatchId(userId, now)
  let mine: MatchRow | null = active == null ? null : await findMatch(active)

  if (mine?.status === 'playing') {
    return { status: 'found', id: mine.id }
  }

  if (!mine) {
    try {
      await createRoom(userId, 'public', deckId, now, SEARCH_TIMEOUT_MS)
    } catch (error) {
      // Another search of this player (a second tab, a repeated request) got there first.
      if (!(error instanceof ApiException) || error.messageKey !== 'errors.alreadyInMatch') {
        throw error
      }

      return statusOf(userId, now)
    }
  }

  // Two searches at once may have opened two rooms: the player keeps only the oldest one.
  const ticket = await searchOf(userId)

  if (!ticket) {
    return statusOf(userId, now)
  }

  await closeOtherRooms(userId, ticket.id)
  mine = (await findMatch(ticket.id))!

  if (mine.status !== 'waiting') {
    return statusOf(userId, now)
  }

  const ticketId = mine.id
  const rooms = (await DB.table('matches').where('status', 'waiting').where('visibility', 'public').get())
    .map(parseMatch)
    .filter((room) => room.playerA !== userId && room.id < ticketId)
  const ratings = await ratingsOf([userId, ...rooms.map((room) => room.playerA)])
  const rating = ratings.get(userId) ?? 1200
  const elapsed = now - startOf(mine)
  const candidates = rooms
    .map((room) => ({ room, gap: Math.abs((ratings.get(room.playerA) ?? 1200) - rating) }))
    .filter(({ room, gap }) => gap <= prestigeWindow(Math.max(elapsed, now - startOf(room))))
    .sort((a, b) => a.gap - b.gap || a.room.id - b.room.id)

  for (const { room } of candidates) {
    // Leave the own room first, so nobody takes its seat while this player sits at another.
    if (!(await saveMatch(mine, { status: 'closed' }))) {
      return statusOf(userId, now)
    }

    try {
      return { status: 'found', ...(await joinRoom(userId, { matchId: room.id }, deckId, now)) }
    } catch (error) {
      const key = error instanceof ApiException ? error.messageKey : null

      if (key !== 'errors.roomTaken' && key !== 'errors.alreadyInMatch') {
        throw error
      }

      // A rival sat at this player's other room meanwhile: that match is the one.
      if (key === 'errors.alreadyInMatch') {
        return statusOf(userId, now)
      }

      // Somebody else took that seat: back to waiting, with the same deadline.
      if (!(await saveMatch({ ...mine, version: mine.version + 1 }, { status: 'waiting' }))) {
        return statusOf(userId, now)
      }

      mine = (await findMatch(mine.id))!
    }
  }

  return { status: 'searching', expiresIn: Math.max(0, (mine.expiresAt ?? now) - now), window: prestigeWindow(elapsed) }
}

/** The search of a player as it stands now (after a race it lost). */
async function statusOf(userId: number, now: number): Promise<SearchStatus> {
  const active = await activeMatchId(userId, now)
  const match = active == null ? null : await findMatch(active)

  if (match?.status === 'playing') {
    return { status: 'found', id: match.id }
  }

  if (match?.status === 'waiting') {
    return {
      status: 'searching',
      expiresIn: Math.max(0, (match.expiresAt ?? now) - now),
      window: prestigeWindow(now - startOf(match))
    }
  }

  return { status: 'timeout' }
}

/**
 * Stops searching (POST /api/cancelSearch): closes the player's waiting room.
 * If a rival took its seat just before, the match is already on: it says so.
 */
export async function cancelSearch(userId: number, now: number = Date.now()): Promise<SearchStatus> {
  // Every waiting room of the player closes (there may be more than one after searches at once).
  await closeOtherRooms(userId)

  const status = await statusOf(userId, now)

  return status.status === 'found' ? status : { status: 'timeout' }
}
