import { ELEMENT_ICONS } from '@/app/(protected)/(battle)/utils/icons'
import { Element } from '@/app/(protected)/(engine)/models/Element'
import { MatchEvent } from '@/app/(protected)/(engine)/models/MatchEvent'
import { MatchState } from '@/app/(protected)/(engine)/models/MatchState'
import { PlayerId } from '@/app/(protected)/(engine)/models/PlayerId'
import { SlotRef } from '@/app/(protected)/(engine)/models/SlotRef'
import { Translator } from '@/app/i18n/translate'

export interface FloatText {
  text: string
  /** `poison`, `burn`: the damage a status deals at the start of the phase, in its color. */
  tone: 'damage' | 'heal' | 'buff' | 'info' | 'poison' | 'burn'
}

/**
 * A short animation over a card when one of its states changes: a poison or a burn that starts or hurts, ice that
 * forms, stars that appear, a crosshair that closes, a shield that breaks, a cleanse, smoke, a contract or a boon.
 */
export type Burst =
  'poison' | 'burn' | 'freeze' | 'prey' | 'stun' | 'shieldBreak' | 'cleanse' | 'veil' | 'contract' | 'boon'

/** What a slot shows while a moment of the resolution plays. */
export interface SlotEffects {
  floats: FloatText[]
  attacking: boolean
  hit: boolean
  summoned: boolean
  /** An ally died here (its token is gone: the slot shows a puff). */
  dying: boolean
  /** The ally slid here from this many slots away (from − to), to animate the move. */
  shift: number
  bursts: Burst[]
  /** The element of a hit that landed here: a flash of its color. */
  flash: Element | null
}

/** An attack of the moment, to draw its arrow. */
export interface AttackLine {
  from: SlotRef
  to: SlotRef
  missed: boolean
}

export function refKey(ref: SlotRef): string {
  return `${ref.player}:${ref.slot}`
}

/**
 * The animations of each slot for the events of one moment of the resolution. `board` (the board after the moment)
 * says where the allies of a side are, for the effects that reach all of them (a veil, a boon).
 */
export function slotEffects(events: MatchEvent[], t: Translator, board?: MatchState | null): Map<string, SlotEffects> {
  const effects = new Map<string, SlotEffects>()

  const of = (ref: SlotRef) => {
    const key = refKey(ref)

    if (!effects.has(key)) {
      effects.set(key, {
        floats: [],
        attacking: false,
        hit: false,
        summoned: false,
        dying: false,
        shift: 0,
        bursts: [],
        flash: null
      })
    }

    return effects.get(key)!
  }

  const burst = (ref: SlotRef, kind: Burst) => {
    const slot = of(ref)

    if (!slot.bursts.includes(kind)) {
      slot.bursts.push(kind)
    }
  }

  /** The places of a side's allies on the board, and its hero when `hero`. */
  const sideRefs = (player: PlayerId, hero: boolean): SlotRef[] => [
    ...(hero ? [{ player, slot: 'hero' } as const] : []),
    ...(board?.players[player].allies ?? []).flatMap((unit, slot) => (unit ? [{ player, slot }] : []))
  ]

  for (const event of events) {
    switch (event.type) {
      case 'attack':
        of(event.attacker).attacking = true
        of(event.target).hit = true
        break
      case 'miss':
        of(event.attacker).attacking = true
        of(event.target).floats.push({ text: t('battle.floats.miss'), tone: 'info' })
        break
      case 'damage':
        if (event.absorbed > 0) {
          of(event.target).floats.push({ text: `-${event.absorbed} 🛡️`, tone: 'info' })
        }

        if (event.amount > 0) {
          // Poison and burns hurt at the start of the phase: their own color and pulse, not a blow.
          const tick = event.status === 'poison' || event.status === 'burn' ? event.status : null

          of(event.target).floats.push({
            text: `-${event.amount}${event.element ? ` ${ELEMENT_ICONS[event.element]}` : ''}${scaleText(event.scale)}`,
            tone: tick ?? 'damage'
          })

          if (tick) {
            burst(event.target, tick)
          } else {
            of(event.target).hit = true
          }

          if (event.element) {
            of(event.target).flash = event.element
          }
        }

        break
      case 'heal':
        of(event.target).floats.push({ text: `+${event.amount}`, tone: 'heal' })
        break
      case 'buff':
        of(event.target).floats.push({
          text: event.health ? `+${event.attack}/+${event.health}` : `+${event.attack} ⚔️`,
          tone: 'buff'
        })
        break
      case 'shieldBlock':
        of(event.target).floats.push({ text: t('battle.floats.blocked'), tone: 'info' })
        burst(event.target, 'shieldBreak')
        break
      case 'stun':
        of(event.target).floats.push({ text: t('battle.floats.stun'), tone: 'info' })
        burst(event.target, 'stun')
        break
      case 'status':
        burst(event.target, event.status)
        break
      case 'cleanse':
        burst(event.target, 'cleanse')
        break
      case 'veil':
        for (const ref of sideRefs(event.player, !!board?.players[event.player].hero.veil)) {
          burst(ref, 'veil')
        }

        break
      case 'boon':
        for (const ref of sideRefs(event.player, true)) {
          burst(ref, 'boon')
        }

        break
      case 'contract':
        burst({ player: event.player, slot: event.slot }, 'contract')
        break
      case 'contractEnd':
        if (event.slot !== null) {
          burst({ player: event.owner, slot: event.slot }, 'contract')
        }

        break
      case 'summon':
        of({ player: event.player, slot: event.slot }).summoned = true
        break

      case 'death': {
        const slot = of({ player: event.player, slot: event.slot })

        slot.floats.push({ text: '💀', tone: 'info' })
        slot.dying = true
        break
      }

      case 'move':
        of({ player: event.player, slot: event.to }).shift = event.from - event.to
        break
      default:
        break
    }
  }

  return effects
}

/** How much harder (×2) or softer (½) an element hit, after its damage on the float. */
function scaleText(scale?: number): string {
  if (!scale || scale === 1) {
    return ''
  }

  return scale > 1 ? ` ×${scale}` : ' ½'
}

/** The attacks of one moment of the resolution (hits and misses), to draw their arrows. */
export function attackLines(events: MatchEvent[]): AttackLine[] {
  return events.flatMap((event) =>
    event.type === 'attack' || event.type === 'miss'
      ? [{ from: event.attacker, to: event.target, missed: event.type === 'miss' }]
      : []
  )
}

/** Whether a hero takes a heavy blow in this moment (the board shakes). */
export function heavyHeroHit(events: MatchEvent[], threshold = 10): boolean {
  return events.some((event) => event.type === 'damage' && event.target.slot === 'hero' && event.amount >= threshold)
}
