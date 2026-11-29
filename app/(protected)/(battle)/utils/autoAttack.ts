import { projectPlan } from '@/app/(protected)/(battle)/utils/projection'
import { ACTIONS_PER_PHASE } from '@/app/(protected)/(engine)/data/rules'
import { MatchState } from '@/app/(protected)/(engine)/models/MatchState'
import { PlannedAction } from '@/app/(protected)/(engine)/models/PlannedAction'
import { opponentOf, PlayerId } from '@/app/(protected)/(engine)/models/PlayerId'
import { SlotRef } from '@/app/(protected)/(engine)/models/SlotRef'

/**
 * The plain attacks at the enemy hero that can still be added after `timeline`:
 * one for each ally on the board that can attack (in slot order), and then the
 * hero's, if it has a weapon. No ability is used. Each one is checked with the
 * projection (exhausted, frozen, stunned, disarmed, just summoned, a hidden
 * hero...), so only the ones that would work are returned, while the timeline
 * has room. A guardian of the rival still takes the blows aimed at its hero
 * when the phase resolves (unless the striker is ranged), as with any attack.
 */
export function autoAttackActions(state: MatchState, player: PlayerId, timeline: PlannedAction[]): PlannedAction[] {
  const target: SlotRef = { player: opponentOf(player), slot: 'hero' }
  const added: PlannedAction[] = []

  const works = (action: PlannedAction) => {
    const next = [...timeline, ...added, action]

    return projectPlan(state, player, next).steps[next.length - 1].failure == null
  }

  const room = () => timeline.length + added.length < ACTIONS_PER_PHASE

  if (!room()) {
    return added
  }

  // The allies as they would be after what is already programmed (a summoned one included: the projection tells if it is ready).
  const board = projectPlan(state, player, timeline).board

  for (const unit of board.players[player].allies) {
    if (!room()) {
      return added
    }

    const action: PlannedAction | null = unit ? { kind: 'allyAttack', allyUid: unit.uid, target } : null

    if (action && works(action)) {
      added.push(action)
    }
  }

  const heroAttack: PlannedAction = { kind: 'heroAttack', target }

  if (room() && works(heroAttack)) {
    added.push(heroAttack)
  }

  return added
}
