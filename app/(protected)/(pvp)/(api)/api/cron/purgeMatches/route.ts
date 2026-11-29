import { timingSafeEqual } from 'crypto'
import { purgeOldMatches } from '@/app/(protected)/(pvp)/services/matchRows'
import { ApiException } from '@/app/models/ApiException'
import { withApi } from '@/app/utils/api-server'

/** Whether the request comes from Vercel Cron: `Authorization: Bearer <CRON_SECRET>` (never without the secret). */
function fromCron(authorization: string | null): boolean {
  const secret = process.env.CRON_SECRET
  const expected = Buffer.from(`Bearer ${secret}`)
  const given = Buffer.from(authorization ?? '')

  return !!secret && expected.length === given.length && timingSafeEqual(expected, given)
}

/**
 * GET /api/cron/purgeMatches — run daily by Vercel Cron (vercel.json): deletes the online matches
 * that ended and the rooms that closed more than a day ago, so `matches` does not grow forever.
 */
export const GET = withApi(async (request) => {
  if (!fromCron(request.headers.get('authorization'))) {
    throw new ApiException('errors.notAuthenticated', 401)
  }

  return { deleted: await purgeOldMatches() }
})
