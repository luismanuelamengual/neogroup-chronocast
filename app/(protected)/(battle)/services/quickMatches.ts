import '@/app/(protected)/(cards)/utils/catalog'
import { DB } from '@neogroup/neorm'
import { randomInt } from 'crypto'
import { QUICK_MATCH_AI_LEVEL, QUICK_MATCH_TTL_MS } from '@/app/(protected)/(battle)/data/quickMatch'
import { QuickMatchReward, QuickMatchTicket } from '@/app/(protected)/(battle)/models/QuickMatchDto'
import { createPracticeMatch } from '@/app/(protected)/(battle)/utils/practice'
import { randomRival } from '@/app/(protected)/(battle)/utils/randomDeck'
import { replayBattle } from '@/app/(protected)/(battle)/utils/replayBattle'
import { readRecord } from '@/app/(protected)/(campaign)/utils/readRecord'
import { readSignedData, signData } from '@/app/(protected)/(campaign)/utils/ticket'
import { getCollection } from '@/app/(protected)/(collection)/services/collection'
import { getDeck, toDeckList } from '@/app/(protected)/(collection)/services/decks'
import { deckProblems } from '@/app/(protected)/(collection)/utils/deckProblems'
import { DeckList } from '@/app/(protected)/(engine)/models/DeckList'
import { MatchResult } from '@/app/(protected)/(engine)/models/MatchState'
import { QUICK_MATCH_XP } from '@/app/(protected)/(progression)/data/levels'
import { grantXp } from '@/app/(protected)/(progression)/services/levels'
import { levelForXp } from '@/app/(protected)/(progression)/utils/levels'
import { dayStart } from '@/app/(protected)/(pvp)/utils/rewards'
import { QUICK_MATCH_GOLD } from '@/app/(protected)/(shop)/data/gold'
import { earnGold } from '@/app/(protected)/(shop)/services/shop'
import { ApiException } from '@/app/models/ApiException'
import { column } from '@/app/utils/rows'

/**
 * Quick matches are not stored (`matches` is only for online ones): the
 * server hands out a signed ticket with the seed and both decks, as in the
 * campaign, and only keeps in `users` the id of the last ticket it dealt
 * (`quickTicketId`, null once claimed, so a newer match voids an older one and
 * each one pays once) and the prizes of the day (`quickPrizesDay`, `quickPrizes`).
 */
const SCOPE = 'quick'

/** What a quick match ticket carries, signed by the server. */
interface QuickTicketData {
  userId: number
  /** Matches the player's `quickTicketId` while it is the last one dealt and unclaimed. */
  id: number
  seed: number
  deck: DeckList
  rival: DeckList
  issuedAt: number
}

/** The gold a quick match pays the player ("a") for its result. */
export function quickMatchGold(result: MatchResult): number {
  return result.winner == null
    ? QUICK_MATCH_GOLD.draw
    : result.winner === 'a'
      ? QUICK_MATCH_GOLD.win
      : QUICK_MATCH_GOLD.loss
}

/** The XP a quick match pays the player ("a") for its result. */
export function quickMatchXp(result: MatchResult): number {
  return result.winner == null ? QUICK_MATCH_XP.draw : result.winner === 'a' ? QUICK_MATCH_XP.win : QUICK_MATCH_XP.loss
}

/** The player's level, from its XP (as the shop reads it). */
async function playerLevel(userId: number): Promise<number> {
  return levelForXp(Number((await DB.table('users').where('id', userId).first())?.xp ?? 0))
}

/**
 * Deals a quick match: the server picks the seed and the computer's random
 * hero and deck, limited to the heroes and rarities the player's level opened
 * in the shop (the same rival again for a rematch of one of the player's
 * tickets) and signs them with a copy of the player's deck, so the result can
 * only be claimed for the match it dealt. Any earlier unclaimed quick match of
 * the player can no longer be claimed.
 */
export async function startQuickMatch(
  userId: number,
  deckId: number,
  rematchOf: string | null = null,
  now: number = Date.now()
): Promise<QuickMatchTicket> {
  const deck = toDeckList(await getDeck(userId, deckId))

  if (deckProblems(deck, await getCollection(userId)).length > 0) {
    throw new ApiException('errors.deckNotPlayable')
  }

  // A rematch reads the rival of one of the player's own tickets (even an expired or claimed one).
  const previous = typeof rematchOf === 'string' ? readSignedData<QuickTicketData>(SCOPE, rematchOf) : null
  const rival: DeckList =
    previous && previous.userId === userId
      ? previous.rival
      : randomRival(deck.heroId, randomInt(2 ** 31), await playerLevel(userId))
  const seed = randomInt(2 ** 31)
  const id = randomInt(1, 2 ** 31)

  await DB.table('users').where('id', userId).update({ quickTicketId: id })

  return { ticket: signData(SCOPE, { userId, id, seed, deck, rival, issuedAt: now }), seed, deck, rival }
}

/**
 * Claims the gold of a quick match (docs/PLAN.md, section 13.4, as in the
 * campaign): the server plays it again from the seed and decks it dealt, the
 * player's mulligan and timelines, and the computer's deterministic AI. Only
 * a replay that reaches the end pays gold and XP, by its result, once per
 * match and for at most `QUICK_MATCH_GOLD.prizesPerDay` matches a day.
 */
export async function finishQuickMatch(
  userId: number,
  ticket: unknown,
  rawRecord: unknown,
  now: number = Date.now()
): Promise<QuickMatchReward> {
  const data = readSignedData<QuickTicketData>(SCOPE, ticket)

  if (!data || data.userId !== userId) {
    throw new ApiException('errors.invalidTicket')
  }

  if (now - data.issuedAt > QUICK_MATCH_TTL_MS) {
    throw new ApiException('errors.ticketExpired')
  }

  const { deck, rival } = data
  const initial = createPracticeMatch(deck, rival, data.seed)
  const final = replayBattle(initial, readRecord(rawRecord), QUICK_MATCH_AI_LEVEL)

  if (!final?.result) {
    throw new ApiException('errors.battleNotVerified')
  }

  const result = final.result
  const reward: QuickMatchReward = {
    ratingDelta: 0,
    rating: 0,
    gold: 0,
    firstWin: false,
    xp: 0,
    level: null,
    capped: false
  }

  await DB.transaction(async () => {
    const user = await DB.table('users').where('id', userId).first()
    const today = dayStart(now)
    const prizes =
      Number(column(user ?? {}, 'quickPrizesDay') ?? 0) === today ? Number(column(user ?? {}, 'quickPrizes') ?? 0) : 0

    reward.capped = prizes >= QUICK_MATCH_GOLD.prizesPerDay
    reward.gold = reward.capped ? 0 : quickMatchGold(result)
    reward.xp = reward.capped ? 0 : quickMatchXp(result)

    // Only the last ticket dealt pays, and only once (two claims at once: the second pays nothing).
    const changed = await DB.table('users')
      .where('id', userId)
      .where('quickTicketId', data.id)
      .update({
        quickTicketId: null,
        quickPrizesDay: today,
        quickPrizes: prizes + (reward.gold > 0 ? 1 : 0)
      })

    if (!changed) {
      throw new ApiException('errors.invalidTicket')
    }

    if (reward.gold > 0) {
      await earnGold(userId, reward.gold)
    }

    reward.level = await grantXp(userId, reward.xp)

    reward.rating = Number((await DB.table('users').where('id', userId).first())?.rating ?? 0)
  })

  return reward
}
