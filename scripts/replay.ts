/* eslint-disable no-console */
/**
 * Plays again a match exported from the battle screen (Log → Copy or
 * Download) and prints its log, phase by phase: the engine is deterministic,
 * so the start of the match and both timelines of every phase rebuild every
 * event. It also checks that the result is the one the screen showed.
 *
 * Online matches can't be replayed (the screen never knows the rival's hidden
 * cards): their phases are printed as the screen saw them.
 *
 * Usage: yarn replay <file.json> [es|en] [--json]
 *          --json  also prints the board (heroes and allies) after each phase
 */
import '@/app/(protected)/(cards)/utils/catalog'
import { readFileSync } from 'fs'
import { describePhase, replayHistory } from '@/app/(protected)/(battle)/utils/matchLog'
import { MatchRecord } from '@/app/(protected)/(engine)/models/MatchRecord'
import { MatchState } from '@/app/(protected)/(engine)/models/MatchState'
import { PLAYER_IDS } from '@/app/(protected)/(engine)/models/PlayerId'
import { getCard } from '@/app/(protected)/(engine)/utils/registry'
import { cardName } from '@/app/i18n/cards'
import { isLocale, Locale } from '@/app/i18n/config'
import { createTranslator } from '@/app/i18n/translate'

const args = process.argv.slice(2)
const file = args.find((arg) => !arg.startsWith('--') && !isLocale(arg))
const locale: Locale = (args.find((arg) => isLocale(arg)) as Locale | undefined) ?? 'es'
const boards = args.includes('--json')

if (!file) {
  console.error('Usage: yarn replay <file.json> [es|en] [--json]')
  process.exit(1)
}

const record = JSON.parse(readFileSync(file, 'utf8')) as MatchRecord

if (record.format !== 'chronocast-match') {
  console.error('Not a ChronoCast match log.')
  process.exit(1)
}

const t = createTranslator(locale)
const card = (id: string) => cardName(getCard(id), locale)

function board(state: MatchState): string {
  return PLAYER_IDS.map((id) => {
    const side = state.players[id]
    const allies = side.allies.map((unit) =>
      unit ? `${card(unit.cardId)} ${unit.attack}/${unit.health}${unit.shield ? ' 🔰' : ''}` : '·'
    )

    return `  ${id}: ${card(side.hero.cardId)} ${side.hero.health}♥ ${side.energy}⚡ | ${allies.join(' | ')}`
  }).join('\n')
}

console.log(
  `${record.mode} ${record.matchId ?? ''} · v${record.appVersion} · ${record.exportedAt} · me: ${record.me}` +
    ` (${card(record.heroes.a)} vs ${card(record.heroes.b)})`
)

// Online the start can't be rebuilt (hidden cards): the phases as the screen saw them, without replaying.
const replay = record.start ? replayHistory({ start: record.start, phases: record.phases }) : null
const logs = replay?.logs ?? record.snapshots ?? []

if (!replay) {
  console.log('\nOnline match: the phases as this screen saw them (not replayed).')
}

for (const log of logs) {
  console.log(`\n— ${t('battle.phase', { phase: log.phase })} —`)

  if (boards) {
    console.log(board(log.before))
  }

  console.log(describePhase(log, t, card).join('\n'))
}

if (!replay) {
  process.exit(0)
}

const { state } = replay

if (boards) {
  console.log(`\n${board(state)}`)
}

const expected = record.result
const same = !expected || (expected.winner === state.result?.winner && expected.reason === state.result?.reason)

console.log(`\nResult: ${JSON.stringify(state.result)}${expected ? ` · exported: ${JSON.stringify(expected)}` : ''}`)

if (!same && expected?.reason !== 'surrender' && expected?.reason !== 'abandon') {
  console.log('⚠️  The replay does not reach the exported result.')
  process.exitCode = 2
}
