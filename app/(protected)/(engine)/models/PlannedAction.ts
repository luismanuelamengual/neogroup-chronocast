import { SlotRef } from '@/app/(protected)/(engine)/models/SlotRef'

/** One of the 6 actions of a timeline (docs/PLAN.md, section 2.4). */
export type PlannedAction =
  | { kind: 'wait' }
  /** Discard a card of the hand for +1 Chronos capacity. */
  | { kind: 'sacrifice'; cardUid: number }
  /** Play a card of the hand (or of the discard pile, with `resurge`). Allies go to `slot`. */
  | { kind: 'play'; cardUid: number; slot?: number; targets?: SlotRef[] }
  | { kind: 'allyAttack'; allyUid: number; target: SlotRef }
  | { kind: 'heroAttack'; target: SlotRef }
  /** `cardId`: the card of the deck the ability asks to choose (`choice` of the ability). */
  | { kind: 'heroAbility'; targets?: SlotRef[]; cardId?: string }
  /** Use the ability of an ally (instead of attacking with it that phase). */
  | { kind: 'allyAbility'; allyUid: number; targets?: SlotRef[] }
  /** Use the ability of an artifact in play (once per phase). */
  | { kind: 'artifactAbility'; artifactUid: number; targets?: SlotRef[] }
  /** Move an ally to an empty neighboring slot (any empty slot with `agile`). It never swaps places. */
  | { kind: 'move'; allyUid: number; toSlot: number }

export type Timeline = PlannedAction[]

export const WAIT: PlannedAction = { kind: 'wait' }

/** A timeline of 5 "wait". */
export function emptyTimeline(): Timeline {
  return [WAIT, WAIT, WAIT, WAIT, WAIT].map((action) => ({ ...action }))
}
