import { StatusMark } from '@/app/(protected)/(battle)/components/StatusIcon'
import { Keyword, KEYWORDS } from '@/app/(protected)/(engine)/models/Keyword'
import { Afflictions, HeroState, PlayerState, Unit } from '@/app/(protected)/(engine)/models/MatchState'
import { MatchEngine } from '@/app/(protected)/(engine)/utils/engine'

/**
 * How the board draws the lasting states of an ally or a hero, in three layers:
 *   - one OVERLAY over the whole card (a tint, ice, stars...), the most serious one only;
 *   - CHIPS with a counter on a rail down its left side (what is left of each state);
 *   - FRAMES for the keywords that change who can attack it (guardian, flying, stealth, shield, thorns).
 * The animations of the moments when a state starts, hurts or breaks live in `utils/effects.ts`.
 */
export type StatusOverlay = 'freeze' | 'stun' | 'doom' | 'burn' | 'poison'

/** The states that tint the whole card, most serious first: only the first one present is drawn. */
export const OVERLAY_PRIORITY: StatusOverlay[] = ['freeze', 'stun', 'doom', 'burn', 'poison']

/** The order of the chips on the rail, top to bottom. */
const CHIP_ORDER: StatusMark[] = [
  'freeze',
  'stun',
  'doom',
  'burn',
  'poison',
  'prey',
  'disarm',
  'silence',
  'veil',
  'contract',
  'fresh',
  'guard',
  'empower',
  'allyDiscount'
]

/** Most chips the rail shows: past it, the last one says how many more there are. */
export const MAX_CHIPS = 3

export interface StatusChip {
  mark: StatusMark
  /** The big number: what is left (poison, phases...). None: the chip is only its icon. */
  count?: number
  /** A small note beside the number (a burn of more than 1 a phase: "×2"). */
  extra?: string
}

/** A keyword on the strip of icons over the card. */
export interface KeywordMark {
  keyword: Keyword
  /** Switched off for now (`suppressed`), or an `echo` already used: drawn grey and crossed out. */
  off: boolean
  /** A number beside it: the `thorns` damage, or the attacks left with `frenzy`. */
  count?: number
}

export interface CardStatus {
  overlay: StatusOverlay | null
  chips: StatusChip[]
  keywords: KeywordMark[]
  /** Keywords drawn as a frame around the card. */
  frames: FrameKeyword[]
  /** Marked as Prey: a red crosshair over the illustration. */
  prey: boolean
  /** Can't attack for now: its attack circle is crossed out. */
  disarmed: boolean
  /** Can't use its ability: its ability badge is crossed out. */
  silenced: boolean
  /** Poison left, to raise the green tint (0 to 1). */
  poisonLevel: number
}

export type FrameKeyword = 'guardian' | 'flying' | 'stealth' | 'shield' | 'thorns'

/** Keywords that don't matter once the card is on the board. */
const HAND_ONLY: Keyword[] = ['unique', 'resurge']

/** Phases a state still lasts, counting the current one (it ends when the phase is past `untilPhase`). */
export function phasesLeft(untilPhase: number, phase: number): number {
  return Math.max(0, untilPhase - phase + 1)
}

/** Poison, burn and freeze, the same on a hero or an ally. */
function afflictionChips(subject: Afflictions, phase: number): StatusChip[] {
  const chips: StatusChip[] = []

  if ((subject.frozenUntilPhase ?? 0) >= phase) {
    chips.push({ mark: 'freeze', count: phasesLeft(subject.frozenUntilPhase!, phase) })
  }

  if (subject.burn && subject.burnPhases) {
    chips.push({ mark: 'burn', count: subject.burnPhases, extra: subject.burn > 1 ? `×${subject.burn}` : undefined })
  }

  if (subject.poison) {
    chips.push({ mark: 'poison', count: subject.poison })
  }

  return chips
}

/** The most serious state present, from its chips. */
function overlayOf(chips: StatusChip[]): StatusOverlay | null {
  return OVERLAY_PRIORITY.find((overlay) => chips.some((chip) => chip.mark === overlay)) ?? null
}

function sortChips(chips: StatusChip[]): StatusChip[] {
  return [...chips].sort((a, b) => CHIP_ORDER.indexOf(a.mark) - CHIP_ORDER.indexOf(b.mark))
}

/** The chips the rail can show: past MAX_CHIPS, the last one becomes "+N". */
export function visibleChips(chips: StatusChip[]): { chips: StatusChip[]; more: number } {
  if (chips.length <= MAX_CHIPS) {
    return { chips, more: 0 }
  }

  return { chips: chips.slice(0, MAX_CHIPS - 1), more: chips.length - (MAX_CHIPS - 1) }
}

/** Everything the board draws about an ally. */
export function unitStatus(unit: Unit, engine: MatchEngine): CardStatus {
  const phase = engine.state.phase
  const chips = afflictionChips(unit, phase)
  const frozen = engine.isFrozen(unit)
  const has = (keyword: Keyword) => engine.hasKeyword(unit, keyword)
  const suppressed = (keyword: Keyword) =>
    !!unit.suppressed && unit.suppressed.untilPhase >= phase && unit.suppressed.keywords.includes(keyword)
  const disarmed = engine.isRestrained(unit, 'disarms')
  const silenced = engine.isRestrained(unit, 'silences')
  const prey = !!unit.prey && unit.prey.untilPhase >= phase

  if (unit.stunnedUntilPhase >= phase && !frozen) {
    chips.push({ mark: 'stun', count: phasesLeft(unit.stunnedUntilPhase, phase) })
  }

  if (unit.doomed) {
    chips.push({ mark: 'doom' })
  }

  if (prey) {
    chips.push({ mark: 'prey', count: phasesLeft(unit.prey!.untilPhase, phase) })
  }

  if (disarmed) {
    const timed = (unit.disarmedUntilPhase ?? 0) >= phase

    chips.push({ mark: 'disarm', count: timed ? phasesLeft(unit.disarmedUntilPhase!, phase) : undefined })
  }

  if (silenced) {
    chips.push({ mark: 'silence' })
  }

  if (unit.veil && unit.veil.untilPhase >= phase) {
    chips.push({ mark: 'veil', count: phasesLeft(unit.veil.untilPhase, phase) })
  }

  if (unit.contract) {
    chips.push({ mark: 'contract', count: phasesLeft(unit.contract.untilPhase, phase) })
  }

  if (unit.enteredPhase === phase && !has('charge') && !frozen && unit.stunnedUntilPhase < phase) {
    chips.push({ mark: 'fresh' })
  }

  // Its own keywords and the ones lent by an aura, plus the switched-off ones (still on the card, crossed out).
  const keywords: KeywordMark[] = KEYWORDS.filter(
    (keyword) =>
      !HAND_ONLY.includes(keyword) && (has(keyword) || (suppressed(keyword) && unit.keywords.includes(keyword)))
  )
    // A shield that already blocked a hit is gone, though the keyword stays on the card.
    .filter((keyword) => keyword !== 'shield' || unit.shield || suppressed(keyword))
    .map((keyword) => {
      const mark: KeywordMark = { keyword, off: suppressed(keyword) || (keyword === 'echo' && unit.echoUsed) }

      if (keyword === 'thorns' && unit.thorns > 0) {
        mark.count = unit.thorns
      } else if (keyword === 'frenzy' && !mark.off) {
        mark.count = Math.max(0, 2 - unit.attacksThisPhase)
      }

      return mark
    })
  const frames = (['guardian', 'flying', 'stealth', 'thorns'] as FrameKeyword[]).filter((keyword) => has(keyword))

  if (unit.shield && !suppressed('shield')) {
    frames.push('shield')
  }

  return {
    overlay: overlayOf(chips),
    chips: sortChips(chips),
    keywords,
    frames,
    prey,
    disarmed,
    silenced,
    poisonLevel: Math.min(1, (unit.poison ?? 0) / 4)
  }
}

/** Everything the board draws about a hero: its afflictions, its stealth and the lasting effects of its side. */
export function heroStatus(hero: HeroState, side: PlayerState, phase: number): CardStatus {
  const chips = afflictionChips(hero, phase)
  const veiled = !!hero.veil && hero.veil.untilPhase >= phase

  if (veiled) {
    chips.push({ mark: 'veil', count: phasesLeft(hero.veil!.untilPhase, phase) })
  }

  for (const boon of side.boons ?? []) {
    if (boon.untilPhase >= phase) {
      chips.push({ mark: boon.kind, count: boon.amount })
    }
  }

  return {
    overlay: overlayOf(chips),
    chips: sortChips(chips),
    keywords: veiled ? [{ keyword: 'stealth', off: false }] : [],
    frames: veiled ? ['stealth'] : [],
    prey: false,
    disarmed: false,
    silenced: false,
    poisonLevel: Math.min(1, (hero.poison ?? 0) / 4)
  }
}
