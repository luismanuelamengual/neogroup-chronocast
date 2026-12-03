import type { IconName, StatusMark } from '@/app/(protected)/(battle)/components/StatusIcon'
import {
  ACTIONS_PER_PHASE,
  ALLY_SLOTS,
  BURN_PHASES,
  DRAW_PER_PHASE,
  ENERGY_PER_PHASE,
  FATIGUE_START,
  FATIGUE_STEP,
  HERO_ABILITY_MIN_COST,
  MAX_COPIES,
  MAX_DECK_SIZE,
  MAX_ENERGY,
  MAX_HAND,
  MAX_SACRIFICES_PER_PHASE,
  MAX_UNIQUE_COPIES,
  MIN_DECK_SIZE,
  PHASE_LIMIT,
  PLANNING_SECONDS,
  PREY_DAMAGE,
  SUPPORT_SLOTS
} from '@/app/(protected)/(engine)/data/rules'
import {
  EARTH_STUN_MAX_ATTACK,
  Element,
  ELEMENTS,
  FIRE_BURN,
  FIRE_BURN_PHASES,
  TIME_DRAIN_MIN_DAMAGE
} from '@/app/(protected)/(engine)/models/Element'
import { Keyword, KEYWORDS } from '@/app/(protected)/(engine)/models/Keyword'
import { QUICK_WEAPONS, RANGED_WEAPONS, Subtype } from '@/app/(protected)/(engine)/models/Subtype'
import { Translator } from '@/app/i18n/translate'

/** One line of the help page: an icon, a name and what it does. */
export interface HelpEntry {
  id: string
  icon: string
  /** The board's own icon for it (a keyword on the strip of a card), instead of `icon`. */
  mark?: IconName
  /** The chip it shows on a card in battle, with the same icon and color. */
  chip?: StatusMark
  name: string
  text: string
}

/** A group of entries under a heading, inside a tab. */
export interface HelpGroup {
  id: string
  title: string
  entries: HelpEntry[]
}

/** A tab of the help page. */
export interface HelpSection {
  id: HelpSectionId
  icon: string
  title: string
  groups: HelpGroup[]
}

export const HELP_SECTIONS = ['keywords', 'statuses', 'combat', 'elements', 'cards', 'rules'] as const

export type HelpSectionId = (typeof HELP_SECTIONS)[number]

const SECTION_ICONS: Record<HelpSectionId, string> = {
  keywords: '🏷️',
  statuses: '💫',
  combat: '⚔️',
  elements: '🔥',
  cards: '🃏',
  rules: '📜'
}
const KEYWORD_ICONS: Record<Keyword, string> = {
  guardian: '🛡️',
  quick: '⚡',
  charge: '🐗',
  ranged: '🏹',
  agile: '🔀',
  flying: '🪽',
  stealth: '👁️',
  frenzy: '😡',
  poison: '☠️',
  lifesteal: '🩸',
  shield: '🔰',
  thorns: '🌵',
  retaliate: '↩️',
  cleave: '🌀',
  unique: '💎',
  echo: '🔁',
  resurge: '⚰️'
}
const ELEMENT_ICONS: Record<Element, string> = {
  fire: '🔥',
  ice: '🧊',
  lightning: '⚡',
  shadow: '🌑',
  light: '☀️',
  time: '⏳',
  acid: '🧪',
  arcane: '🔮',
  earth: '🪨',
  sonic: '🔊',
  water: '💧',
  wind: '🌪️'
}

/** Card mechanics that cards name in their text (they are not keywords: each card says what it gets). */
export const HELP_TERMS = ['panoply', 'consume', 'channel', 'spellPower', 'summon'] as const

const TERM_ICONS: Record<(typeof HELP_TERMS)[number], string> = {
  panoply: '🛡️',
  consume: '🕳️',
  channel: '✨',
  spellPower: '🔮',
  summon: '🪄'
}

export const HELP_STATUSES = [
  'poisoned',
  'burning',
  'frozen',
  'stunned',
  'prey',
  'notReady',
  'disarmed',
  'silenced',
  'disabled',
  'veiled',
  'contract',
  'doomed',
  'cleanse'
] as const

const STATUS_ICONS: Record<(typeof HELP_STATUSES)[number], string> = {
  poisoned: '☠️',
  burning: '🔥',
  frozen: '❄️',
  stunned: '💫',
  prey: '🎯',
  notReady: '💤',
  disarmed: '🚫',
  silenced: '🔇',
  disabled: '⛔',
  veiled: '👁️',
  contract: '📜',
  doomed: '⌛',
  cleanse: '🧴'
}
/** The chip each status shows over a card in battle (none: it has no chip). */
const STATUS_CHIPS: Partial<Record<(typeof HELP_STATUSES)[number], StatusMark>> = {
  poisoned: 'poison',
  burning: 'burn',
  frozen: 'freeze',
  stunned: 'stun',
  prey: 'prey',
  notReady: 'fresh',
  disarmed: 'disarm',
  silenced: 'silence',
  veiled: 'veil',
  contract: 'contract',
  doomed: 'doom'
}

export const HELP_COMBAT = [
  'slots',
  'melee',
  'ranged',
  'quick',
  'heroAttack',
  'heroRetaliate',
  'armor',
  'noCounter',
  'abilities',
  'attackOrAbility'
] as const

const COMBAT_ICONS: Record<(typeof HELP_COMBAT)[number], string> = {
  slots: '🎯',
  melee: '🗡️',
  ranged: '🏹',
  quick: '⚡',
  heroAttack: '⚔️',
  heroRetaliate: '↩️',
  armor: '🛡️',
  noCounter: '🤚',
  abilities: '✨',
  attackOrAbility: '✋'
}

export const HELP_DAMAGE_RULES = ['physical', 'resist', 'weak', 'onHit'] as const

const DAMAGE_RULE_ICONS: Record<(typeof HELP_DAMAGE_RULES)[number], string> = {
  physical: '👊',
  resist: '🟢',
  weak: '🔴',
  onHit: 'ℹ️'
}

export const HELP_CARD_TYPES = [
  'hero',
  'ally',
  'ability',
  'weapon',
  'armor',
  'item',
  'attachment',
  'artifact',
  'trap'
] as const

const CARD_TYPE_ICONS: Record<(typeof HELP_CARD_TYPES)[number], string> = {
  hero: '👑',
  ally: '🧑‍🤝‍🧑',
  ability: '✨',
  weapon: '🗡️',
  armor: '🛡️',
  item: '🧪',
  attachment: '📎',
  artifact: '⚙️',
  trap: '🪤'
}

export const HELP_SPEEDS = ['instant', 'fast', 'normal', 'slow'] as const

const SPEED_ICONS: Record<(typeof HELP_SPEEDS)[number], string> = {
  instant: '⏩',
  fast: '⚡',
  normal: '▶️',
  slow: '🐢'
}

export const HELP_RULES = [
  'phase',
  'planning',
  'resolution',
  'failed',
  'chronos',
  'energy',
  'move',
  'hand',
  'fatigue',
  'victory',
  'deck'
] as const

const RULE_ICONS: Record<(typeof HELP_RULES)[number], string> = {
  phase: '🌅',
  planning: '⏱️',
  resolution: '▶️',
  failed: '❌',
  chronos: '⏳',
  energy: '🔋',
  move: '↔️',
  hand: '✋',
  fatigue: '🥵',
  victory: '🏆',
  deck: '🃏'
}

/** "Bow, Crossbow or Sling": the names of some subtypes, joined in the current language. */
function subtypeList(t: Translator, subtypes: readonly Subtype[]): string {
  const names = subtypes.map((subtype) => t(`game.subtypes.${subtype}`))

  return names.length > 1 ? `${names.slice(0, -1).join(', ')} ${t('help.or')} ${names[names.length - 1]}` : names[0]
}

/**
 * The content of the help page, in the language of `t`. The names of the keywords,
 * elements, card types and speeds are the same ones the cards show, and every number
 * comes from the rules of the engine, so the page can't drift from the game.
 */
export function helpSections(t: Translator): HelpSection[] {
  const keywordParams: Partial<Record<Keyword, Record<string, number>>> = { unique: { max: MAX_UNIQUE_COPIES } }
  const elementParams: Partial<Record<Element, Record<string, number>>> = {
    fire: { burn: FIRE_BURN, phases: FIRE_BURN_PHASES },
    time: { min: TIME_DRAIN_MIN_DAMAGE },
    earth: { max: EARTH_STUN_MAX_ATTACK }
  }
  const statusParams: Record<string, Record<string, number>> = {
    burning: { phases: BURN_PHASES },
    prey: { damage: PREY_DAMAGE }
  }
  const combatParams: Record<string, Record<string, string | number>> = {
    ranged: { weapons: subtypeList(t, RANGED_WEAPONS), damage: PREY_DAMAGE },
    quick: { weapons: subtypeList(t, QUICK_WEAPONS) }
  }
  const cardTypeParams: Record<string, Record<string, number>> = {
    ally: { slots: ALLY_SLOTS },
    artifact: { slots: SUPPORT_SLOTS },
    trap: { slots: SUPPORT_SLOTS }
  }
  const ruleParams: Record<string, Record<string, number>> = {
    phase: { draw: DRAW_PER_PHASE, energy: ENERGY_PER_PHASE },
    planning: { actions: ACTIONS_PER_PHASE, seconds: PLANNING_SECONDS },
    chronos: { max: MAX_SACRIFICES_PER_PHASE },
    energy: { max: MAX_ENERGY, min: HERO_ABILITY_MIN_COST },
    hand: { max: MAX_HAND },
    fatigue: { start: FATIGUE_START, step: FATIGUE_STEP },
    victory: { limit: PHASE_LIMIT },
    deck: { min: MIN_DECK_SIZE, max: MAX_DECK_SIZE, copies: MAX_COPIES, unique: MAX_UNIQUE_COPIES }
  }
  const section = (id: HelpSectionId, groups: HelpGroup[]): HelpSection => ({
    id,
    icon: SECTION_ICONS[id],
    title: t(`help.tabs.${id}`),
    groups
  })

  return [
    section('keywords', [
      {
        id: 'keywords',
        title: t('help.groups.keywords'),
        entries: KEYWORDS.map((keyword) => ({
          id: keyword,
          icon: KEYWORD_ICONS[keyword],
          mark: keyword,
          name: t(`game.keywords.${keyword}`),
          text: t(`help.keywords.${keyword}`, keywordParams[keyword])
        }))
      },
      {
        id: 'terms',
        title: t('help.groups.terms'),
        entries: HELP_TERMS.map((term) => ({
          id: term,
          icon: TERM_ICONS[term],
          name: t(`help.terms.${term}.name`),
          text: t(`help.terms.${term}.text`)
        }))
      }
    ]),
    section('statuses', [
      {
        id: 'statuses',
        title: t('help.groups.statuses'),
        entries: HELP_STATUSES.map((status) => ({
          id: status,
          icon: STATUS_ICONS[status],
          chip: STATUS_CHIPS[status],
          name: t(`help.statuses.${status}.name`),
          text: t(`help.statuses.${status}.text`, statusParams[status])
        }))
      }
    ]),
    section('combat', [
      {
        id: 'combat',
        title: t('help.groups.combat'),
        entries: HELP_COMBAT.map((rule) => ({
          id: rule,
          icon: COMBAT_ICONS[rule],
          name: t(`help.combat.${rule}.name`),
          text: t(`help.combat.${rule}.text`, combatParams[rule])
        }))
      }
    ]),
    section('elements', [
      {
        id: 'elements',
        title: t('help.groups.elements'),
        entries: ELEMENTS.map((element) => ({
          id: element,
          icon: ELEMENT_ICONS[element],
          name: t(`game.elements.${element}`),
          text: t(`help.elements.${element}`, elementParams[element])
        }))
      },
      {
        id: 'damage',
        title: t('help.groups.damage'),
        entries: HELP_DAMAGE_RULES.map((rule) => ({
          id: rule,
          icon: DAMAGE_RULE_ICONS[rule],
          name: t(`help.damage.${rule}.name`),
          text: t(`help.damage.${rule}.text`)
        }))
      }
    ]),
    section('cards', [
      {
        id: 'types',
        title: t('help.groups.types'),
        entries: HELP_CARD_TYPES.map((type) => ({
          id: type,
          icon: CARD_TYPE_ICONS[type],
          name: t(`game.types.${type}`),
          text: t(`help.types.${type}`, cardTypeParams[type])
        }))
      },
      {
        id: 'speeds',
        title: t('help.groups.speeds'),
        entries: HELP_SPEEDS.map((speed) => ({
          id: speed,
          icon: SPEED_ICONS[speed],
          name: t(`game.speeds.${speed}`),
          text: t(`help.speeds.${speed}`)
        }))
      }
    ]),
    section('rules', [
      {
        id: 'rules',
        title: t('help.groups.rules'),
        entries: HELP_RULES.map((rule) => ({
          id: rule,
          icon: RULE_ICONS[rule],
          name: t(`help.rules.${rule}.name`),
          text: t(`help.rules.${rule}.text`, ruleParams[rule])
        }))
      }
    ])
  ]
}
