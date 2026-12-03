import { CardType } from '@/app/(protected)/(engine)/models/CardType'
import { Element } from '@/app/(protected)/(engine)/models/Element'
import { Keyword } from '@/app/(protected)/(engine)/models/Keyword'
import { PlannedAction } from '@/app/(protected)/(engine)/models/PlannedAction'
import { Side } from '@/app/(protected)/(engine)/models/Side'

/** Small icons of the keywords that matter on the board. */
export const KEYWORD_ICONS: Partial<Record<Keyword, string>> = {
  guardian: '🛡️',
  quick: '⏩',
  charge: '🐎',
  ranged: '🏹',
  agile: '🌀',
  flying: '🪽',
  stealth: '👁️',
  frenzy: '💢',
  poison: '☠️',
  lifesteal: '🩸',
  shield: '🔰',
  thorns: '🌵',
  retaliate: '↩️',
  cleave: '🪓',
  echo: '🔁',
  resurge: '♻️'
}

/** Icons of the elements of damage (on the cards, the floating numbers and the log). */
export const ELEMENT_ICONS: Record<Element, string> = {
  fire: '🔥',
  ice: '❄️',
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

/** The color of each element: the flash of its hits on the board. */
export const ELEMENT_COLORS: Record<Element, string> = {
  fire: '#ff6a1a',
  ice: '#7fd0ff',
  lightning: '#ffe14a',
  shadow: '#7a3fc0',
  light: '#ffd65a',
  time: '#c9a46b',
  acid: '#7ed33a',
  arcane: '#e04fe8',
  earth: '#a87442',
  sonic: '#3fd6c9',
  water: '#3f8fe8',
  wind: '#bff2e4'
}

export const TYPE_ICONS: Record<CardType, string> = {
  hero: '👑',
  ally: '⚔️',
  ability: '✨',
  weapon: '🗡️',
  armor: '🛡️',
  item: '🧪',
  location: '🏛️',
  trap: '🪤',
  attachment: '🔗',
  artifact: '🏺'
}

export const ACTION_ICONS: Record<PlannedAction['kind'], string> = {
  wait: '⏳',
  sacrifice: '⌛',
  play: '🃏',
  allyAttack: '⚔️',
  heroAttack: '🗡️',
  heroAbility: '✨',
  allyAbility: '🌀',
  artifactAbility: '🔮',
  move: '↔️'
}

/** The emblem of each side: Dawn and Eclipse. */
export const SIDE_ICONS: Record<Side, string> = {
  dawn: '☀️',
  eclipse: '🌑'
}
