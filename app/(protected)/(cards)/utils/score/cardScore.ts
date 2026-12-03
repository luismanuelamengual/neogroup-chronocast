import * as W from '@/app/(protected)/(cards)/utils/score/weights'
import { BURN_PHASES } from '@/app/(protected)/(engine)/data/rules'
import { CardDefinition } from '@/app/(protected)/(engine)/models/CardDefinition'
import { KEYWORDS as KEYWORD_LIST } from '@/app/(protected)/(engine)/models/Keyword'
import { Rarity } from '@/app/(protected)/(engine)/models/Rarity'

/** One line of a score: what it is for and how many points it adds. */
export interface ScorePart {
  label: string
  points: number
}

/** The score of a card: its total, line by line, and the sentences of its text the scorer couldn't read. */
export interface CardScore {
  total: number
  parts: ScorePart[]
  unparsed: string[]
}

/** The tokens other cards summon, by name (in lower case): their score as allies is what summoning one is worth. */
export type TokenLookup = (name: string) => CardDefinition | undefined

/** How an effect is reached: the card it is on, and what multiplies it. */
interface EffectContext {
  card: CardDefinition
  /** The text is an active ability's (it is used on purpose: never "when it dies"). */
  ability: boolean
  findToken?: TokenLookup
}

const NUMBERS: Record<string, number> = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5 }

function count(word: string | undefined): number {
  if (!word) {
    return 1
  }

  return NUMBERS[word] ?? (Number(word) || 1)
}

const round = (value: number) => Math.round(value * 10) / 10

/**
 * The score of a card: a number that says how strong it is, to compare it with any other card and to check that
 * its rarity and its cost fit (`suggestedCost`). Deterministic: it reads the card's stats, keywords,
 * resistances and the sentences of its text (each effect by a fixed rule), with every value in `weights.ts`.
 */
export function cardScore(card: CardDefinition, findToken?: TokenLookup): CardScore {
  const parts: ScorePart[] = []
  const unparsed: string[] = []

  const add = (label: string, points: number) => {
    if (points !== 0) {
      parts.push({ label, points: round(points) })
    }
  }

  const attack = card.attack ?? 0
  const health = card.health ?? 0

  switch (card.type) {
    case 'ally':
      add(`Attack ${attack}`, attack * W.ALLY_ATTACK)
      add(`Health ${health}`, health * W.ALLY_HEALTH)
      break
    case 'hero':
      add(`Health ${health}`, health * W.HERO_HEALTH)
      break

    case 'weapon': {
      const durability = card.durability ?? 1

      add(`Weapon ${attack}×${durability}`, attack * durability * W.WEAPON_DAMAGE + attack * W.WEAPON_ATTACK)

      if (card.effortlessRetaliate) {
        add('Retaliate without wear', attack * W.EFFORTLESS_RETALIATE * W.WEAPON_DAMAGE)
      }

      break
    }

    case 'armor': {
      const durability = card.durability ?? 1
      const armor = card.armor ?? 0

      add(`Armor ${armor}×${durability}`, armor * durability * W.ARMOR_BLOCK + armor * W.ARMOR_POINT)
      break
    }

    case 'attachment': {
      const onEnemy = card.targets?.some((target) => target.startsWith('enemy'))
      const sign = onEnemy ? -1 : 1

      if (attack) {
        add(
          `${onEnemy ? 'Enemy ' : ''}attack ${attack > 0 ? '+' : ''}${attack}`,
          sign * attack * W.ALLY_ATTACK * W.ATTACHMENT_SHARE
        )
      }

      if (health) {
        add(
          `${onEnemy ? 'Enemy ' : ''}health ${health > 0 ? '+' : ''}${health}`,
          sign * health * W.ALLY_HEALTH * W.ATTACHMENT_SHARE
        )
      }

      break
    }
  }

  for (const keyword of card.keywords ?? []) {
    const value = W.KEYWORDS[keyword]
    const points =
      keyword === 'thorns' ? (card.thorns ?? 0) * W.THORNS : value.flat + (value.perAttack ?? 0) * Math.max(attack, 0)

    add(capitalize(keyword), points)
  }

  for (const element of card.resist ?? []) {
    add(`Resists ${element}`, W.RESIST)
  }

  for (const element of card.weak ?? []) {
    add(`Weak to ${element}`, W.WEAK)
  }

  if (card.element && (card.type === 'ally' || card.type === 'weapon')) {
    add(`Element ${card.element}`, W.ELEMENT[card.element] * (card.type === 'weapon' ? (card.durability ?? 1) : 2))
  }

  if (card.speed && card.type !== 'ally' && card.type !== 'hero') {
    add(`Speed ${card.speed}`, W.SPEED[card.speed])
  }

  if (card.spellPower) {
    add(`Spell power +${card.spellPower}`, card.spellPower * W.SPELL_POWER)
  }

  if (card.consume) {
    add(`Consume ${card.consume}`, card.consume * W.CONSUME)
  }

  const context: EffectContext = { card, ability: false, findToken }

  for (const sentence of sentencesOf(card.text)) {
    // A reminder of a flag already valued above (`effortlessRetaliate`).
    if (card.effortlessRetaliate && /retaliate .*doesn't wear it down/i.test(sentence)) {
      continue
    }

    const effect = sentenceValue(sentence, context)

    if (effect == null) {
      unparsed.push(sentence)
      add(`? ${sentence}`, W.EFFECT.unknown)
    } else {
      add(sentence, effect)
    }
  }

  if (card.ability) {
    const ability = card.ability
    const kind = card.type === 'hero' ? 'hero' : card.type === 'ally' ? 'ally' : 'artifact'
    const resource = kind === 'hero' ? 'energy' : (ability.resource ?? 'chronos')
    const effect = sentencesOf(ability.text).reduce((total, sentence) => {
      // Reminders of the flags valued below (`heroCost`, `spendsUse`, `keepsAttack`).
      if (
        (ability.heroCost && /^your hero takes \d+ shadow damage/i.test(sentence)) ||
        (ability.spendsUse && /^it spends 1 use/i.test(sentence)) ||
        (ability.keepsAttack && /^it can still attack/i.test(sentence))
      ) {
        return total
      }

      const value = sentenceValue(sentence, { ...context, ability: true })

      if (value == null) {
        unparsed.push(`[${ability.name}] ${sentence}`)

        return total + W.EFFECT.unknown
      }

      return total + value
    }, 0)
    const costShare = Math.max(0.3, 1 - ability.cost * W.ABILITY_COST[resource])
    let perUse = effect * costShare - (ability.heroCost ?? 0) * W.ABILITY_HERO_COST

    // An ally that uses it doesn't attack: it is worth what it does beyond its attack (never below a share of it).
    if (kind === 'ally' && !ability.keepsAttack && attack > 0) {
      const hit = sentenceValue(`Deal ${attack} damage to an enemy slot.`, context) ?? 0

      perUse = Math.max(perUse - hit * W.ABILITY_LOST_ATTACK, perUse * W.ABILITY_MIN_SHARE)
    }

    // Energy: one that costs more than ENERGY_PER_USE can't be used every phase.
    const frequency =
      kind !== 'hero' && resource === 'energy' ? Math.min(1, W.ENERGY_PER_USE / Math.max(ability.cost, 1)) : 1
    // Spend Use: it is used as many times as the artifact has uses, not for good.
    const spent = ability.spendsUse && card.charges ? Math.min(1, card.charges * W.ABILITY_SPENT_USE) : 1
    const extras = [
      ability.heroCost ? `${ability.heroCost} health` : '',
      ability.spendsUse ? 'spends a use' : '',
      ability.keepsAttack ? 'keeps the attack' : ''
    ].filter(Boolean)

    add(
      `Ability ${ability.name} (${ability.cost}${resource === 'energy' ? '⚡' : ' Chronos'}${extras.length ? `, ${extras.join(', ')}` : ''})`,
      perUse * W.ABILITY_USES[kind] * frequency * spent
    )
  }

  const total = round(parts.reduce((sum, part) => sum + part.points, 0))

  return { total, parts, unparsed }
}

/**
 * Chronos a card should cost for its score and rarity: its points over what each Chronos pays for at that rarity,
 * rounded up (at least 0). Heroes cost nothing.
 */
export function suggestedCost(score: number, rarity: Rarity): number {
  return Math.max(0, Math.ceil(score / W.POINTS_PER_CHRONO[rarity] - 0.15))
}

/** How much power a card has for what it costs: 1 is fair, more is too strong for its cost and rarity. */
export function efficiency(score: number, card: CardDefinition): number {
  return score / (Math.max(card.cost, 0.5) * W.POINTS_PER_CHRONO[card.rarity])
}

/** An ally, or an attachment on an ally of its owner: "it" in its text is its own unit. */
function ownUnit(card: CardDefinition): boolean {
  return (
    card.type === 'ally' || (card.type === 'attachment' && !card.targets?.some((target) => target.startsWith('enemy')))
  )
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/**
 * The sentences of a text that carry an effect: without the ones that only repeat a field (the speed, the uses,
 * spell power, consume, an ability shown on the card) or say how an ability is paid.
 */
function sentencesOf(text: string): string[] {
  return text
    .split(/(?<=[.!])\s+/)
    .map((sentence) => sentence.trim())
    .filter(
      (sentence) =>
        sentence &&
        !/^(Fast|Instant|Slow)\.$/.test(sentence) &&
        !/^\(\d+ uses?\)$/.test(sentence) &&
        !/^Spell power \+\d+/.test(sentence) &&
        !/^Consume \d+ \(/.test(sentence) &&
        !/^Its ability is paid with energy/.test(sentence) &&
        !/^[A-Z][\w' -]* \(\d+⚡?\):/.test(sentence)
    )
}

/** What multiplies the effects of a sentence, by what sets it off. */
function triggerOf(sentence: string, context: EffectContext): { multiplier: number; body: string } {
  const card = context.card
  const lower = sentence.toLowerCase()
  const colon = lower.indexOf(': ')
  const triggered =
    colon >= 0 && /^(when|whenever|at the|attach|until|channel|after|with panoply|while|each time|if)\b/.test(lower)
  const head = triggered ? lower.slice(0, colon) : ''
  const body = triggered ? lower.slice(colon + 2) : lower
  const trap = card.type === 'trap'

  if (!head) {
    if (/^(when|each time|after|at the (start|end) of each phase)\b/.test(lower) && lower.includes(', ')) {
      const comma = lower.indexOf(', ')

      return { multiplier: classify(lower.slice(0, comma), card, trap), body: lower.slice(comma + 2) }
    }

    return { multiplier: W.TRIGGER.play, body }
  }

  if (/^attach to|^until the end/.test(head)) {
    // The attachment's own trigger, if it has one: "attach to an ally of yours: each time it attacks, ..."
    return /^(each time|at the (start|end) of each phase|when)\b/.test(body)
      ? triggerOf(body, context)
      : { multiplier: W.TRIGGER.play, body }
  }

  return { multiplier: classify(head, card, trap), body }
}

/** What multiplies an effect, by the words that set it off ("when it enters", "at the start of each phase"...). */
function classify(head: string, card: CardDefinition, trap: boolean): number {
  const weaponHits = Math.max(1, (card.durability ?? 1) * W.TRIGGER.weaponHit)
  const phases = card.charges ? card.charges * 0.9 : W.TRIGGER.phase
  let multiplier: number = W.TRIGGER.event

  if (/^when it enters|^when it is equipped/.test(head)) {
    multiplier = W.TRIGGER.enter
  } else if (/^(when|if) (it|that ally|an ally under contract) dies/.test(head)) {
    multiplier = W.TRIGGER.death
  } else if (/^at the (start|end) of each phase/.test(head)) {
    multiplier = phases
  } else if (/^channel/.test(head)) {
    multiplier = W.TRIGGER.channel
  } else if (/^after it takes damage/.test(head)) {
    multiplier = W.TRIGGER.damaged
  } else if (/your hero|with it/.test(head) && card.type === 'weapon') {
    multiplier = weaponHits * (/kills|doesn't kill|prey|frozen/.test(head) ? W.CONDITION : 1)
  } else if (/^when it attacks|^each time it attacks|^when your hero attacks|^when your hero hits/.test(head)) {
    multiplier = W.TRIGGER.attack * (/an ally/.test(head) ? 0.8 : 1)
  } else if (/kills|trap of yours goes off|your hero's attack hits/.test(head)) {
    multiplier = W.TRIGGER.rare
  } else if (/^with panoply|^while /.test(head)) {
    multiplier = W.CONDITION
  }

  if (trap) {
    multiplier = 1
  }

  if (/\bif\b/.test(head)) {
    multiplier *= W.CONDITION
  }

  return multiplier
}

/** What the effects of one sentence are worth (null: none of the rules reads it). */
function sentenceValue(sentence: string, context: EffectContext): number | null {
  // A drawback of its own: "when an ally of yours takes damage: it dies".
  if (/of yours takes damage: it dies/i.test(sentence)) {
    return -W.EFFECT.destroyAlly * W.EFFECT_SCALE
  }

  const { multiplier, body } = triggerOf(sentence, context)
  const attachStats = /^attach to [^:]*: it gains/i.test(sentence)
  // "deal 10 damage to an enemy slot; if it kills an ally, draw 2 cards": each part has its own conditions.
  const values = body
    .split('; ')
    .map((clause) => clauseValue(clause, context, attachStats))
    .filter((value): value is number => value != null)

  if (values.length === 0) {
    return null
  }

  return values.reduce((sum, value) => sum + value, 0) * multiplier * W.EFFECT_SCALE
}

/** What one clause of a sentence is worth, with its conditions (null: none of the rules reads it). */
function clauseValue(body: string, context: EffectContext, attachStats: boolean): number | null {
  const value = effectsValue(body, context, attachStats)

  if (value == null) {
    return null
  }

  // "deal 10 damage, +2 for each Beast of yours": the condition only touches the bonus, valued on its own.
  const bonus = /,? \+(\d+) (for each|if)\b/.exec(body)
  // "your hero heals 9, or 18 if it has less than half its health": the base always, the rest only sometimes.
  const alternative = /(\d+),? or (\d+) (?:if|with)\b/.exec(body)

  if (alternative && Number(alternative[1]) > 0) {
    const base = Number(alternative[1])

    return value + (value / base) * (Number(alternative[2]) - base) * W.CONDITION
  }

  if (bonus) {
    return value + Number(bonus[1]) * W.EFFECT.damage * (bonus[2] === 'if' ? W.CONDITION : W.FOR_EACH)
  }

  let scale = 1

  if (/\bif\b|\bwith panoply\b|\bwhile\b/.test(body) && !/if you do/.test(body)) {
    scale *= W.CONDITION
  }

  if (/\bfor (each|every)\b/.test(body)) {
    // "for each card in your discard pile (up to 10)": about half the cap; with no cap, a few.
    const cap = /\(up to \+?(\d+)\)/.exec(body)

    scale *= cap ? Math.max(1, Number(cap[1]) * 0.4) : W.FOR_EACH
  }

  return value * scale
}

/** How many single targets a subject or target counts as. */
function reachOf(target: string, context: EffectContext): number {
  const t = target.trim()
  // "the 2 enemy allies with the most attack": several targets, and the best ones.
  const strongest = /the (\d+|two|three) enemy allies with the most/.exec(t)

  if (strongest) {
    return count(strongest[1]) * W.REACH.conditional
  }

  const conditional = /frozen|prey|damaged|that has|with \d|with the most|whose|enhanced|guardian/.test(t)

  if (/next to/.test(t)) {
    return W.REACH.neighbors
  }

  if (/^(every|each|all|they)\b|\byour (other )?allies\b|\bthem\b/.test(t)) {
    if (/yours too|every (other )?ally\b(?!.*enemy)/.test(t) && !/enemy/.test(t)) {
      return W.REACH.both
    }

    return conditional ? W.REACH.all * 0.5 : W.REACH.all
  }

  if (/\byour (other )?[a-z]+s?\b/.test(t) && !/your hero|your weapon|your armor|your deck|your hand/.test(t)) {
    return W.REACH.tribe
  }

  if (/random/.test(t)) {
    return W.REACH.random
  }

  if (/hero/.test(t)) {
    return W.REACH.hero
  }

  if (/^(it|itself)$/.test(t) && context.card.type === 'ally' && !context.ability) {
    return W.REACH.self
  }

  return conditional ? W.REACH.conditional * 0.7 : W.REACH.single
}

const KEYWORD_PATTERN = new RegExp(`\\b(${KEYWORD_LIST.join('|')})\\b`, 'g')
/** "your allies gain +2 attack and Guardian": who gains (1) and what (2). */
const GAIN_PATTERN = new RegExp(
  '(?:^|[:,;]\\s*|and\\s+|then\\s+)((?:your|an|a|the|that|each|every|it|its|you|this|they)\\b[^,.;:]*?)' +
    '\\s+gains?\\s+([^.;]*)',
  'g'
)
const LOSABLE = '(?:guardian|stealth|quick|retaliate|shield|flying)'
/** "loses Stealth, Quick and Retaliate". */
const LOSE_KEYWORDS_PATTERN = new RegExp(`loses? (${LOSABLE}(?:(?:,| and) ${LOSABLE})*)`, 'g')
/** "your Enhanced allies are Quick", "it has Flying". */
const HAS_KEYWORD_PATTERN = new RegExp(
  `\\b(?:have|has|are|is) (${KEYWORD_LIST.filter((keyword) => keyword !== 'unique').join('|')})\\b`,
  'g'
)

/**
 * The value of the effects in a piece of text (the part after its trigger): every rule that matches adds its
 * points. Null when no rule matches.
 */
function effectsValue(body: string, context: EffectContext, attachStats: boolean): number | null {
  const card = context.card
  let total = 0
  let matched = false

  const hit = (points: number) => {
    total += points
    matched = true
  }

  const temporary = /this phase/.test(body) ? W.THIS_PHASE : 1
  const longer = /two phases|for \d+ phases|next \d+ phases/.test(body) ? W.LONGER : 1
  let m: RegExpExecArray | null

  // Damage: "deal 3 fire damage to an enemy slot", "deal 2 damage to 3 different enemy slots".
  for (m of body.matchAll(
    /deal (\d+)(?: [a-z]+)? damage(?:, plus your spell power,)?(?: to ([^.;]+?))?(?=,|;| and | for | if |\.|$)/g
  )) {
    const amount = Number(m[1])
    const target = m[2] ?? 'an enemy slot'
    const different = /(\d+|two|three) different/.exec(target)
    const reach = different ? count(different[1]) : reachOf(target, context)

    hit(amount * W.EFFECT.damage * reach * (/your hero/.test(target) ? -0.4 : 1))
  }

  // Damage someone takes: "that ally takes 2 damage", "your hero takes 2 shadow damage".
  for (m of body.matchAll(/(?:^|[:,]\s*|and\s+)([a-z' ]*?)\s*takes? (\d+)(?: [a-z]+)? (?:damage|more)/g)) {
    const subject = m[1]
    const amount = Number(m[2])
    const own = !subject || (subject === 'it' && ownUnit(card))

    if (/^each hero/.test(subject)) {
      hit(0)
    } else if (own) {
      // The ally itself (or the one it buffs): it loses that much health.
      hit((-amount * W.ALLY_HEALTH) / W.EFFECT_SCALE)
    } else if (/your hero|your allies|^you$/.test(subject)) {
      hit(amount * W.EFFECT.selfDamage * (/allies/.test(subject) ? 2 : 1))
    } else if (/every damage/.test(subject)) {
      // a reduction, below
    } else {
      hit(amount * W.EFFECT.damage * reachOf(subject, context))
    }
  }

  if (/as much [a-z ]*damage as/.test(body)) {
    hit(25)
  }

  // Healing: "your hero heals 3", "your allies heal 2", "it heals completely".
  for (m of body.matchAll(/(?:^|[:,]\s*|and\s+)([a-z' ]*?)\s*heals? (\d+|completely)/g)) {
    const subject = m[1]

    if (m[2] === 'completely') {
      hit(W.EFFECT.healFull)
    } else if (/your hero|^you$/.test(subject) && !/allies/.test(subject)) {
      hit(Number(m[2]) * W.EFFECT.healHero)
    } else {
      hit(Number(m[2]) * W.EFFECT.healAlly * reachOf(subject || 'it', context))
    }
  }

  // Gains: "+2 attack and +2 health", keywords, durability, uses, energy, Chronos.
  for (m of body.matchAll(GAIN_PATTERN)) {
    const subject = m[1]
    const rest = m[2]
    const reach = reachOf(subject, context)
    const gear =
      /weapon|armor/.test(subject) ||
      (/^(it|this armor)$/.test(subject) && (card.type === 'weapon' || card.type === 'armor'))
    const restTemporary = /this phase/.test(rest) ? W.THIS_PHASE : 1
    let gained = false
    const attackGain = /\+(\d+) attack/.exec(rest)
    const healthGain = /\+(\d+) health/.exec(rest)
    const durabilityGain = /\+?(\d+) durability/.exec(rest)
    const useGain = /(\d+) uses?\b/.exec(rest)
    const energyGain = /(\d+) energy/.exec(rest)
    const chronosGain = /(\d+) chronos/.exec(rest)
    const skipStats = attachStats && m.index === 0 && subject === 'it' && (card.attack != null || card.health != null)

    if (skipStats && (attackGain || healthGain)) {
      hit(0)
    }

    if (attackGain && !skipStats) {
      const amount = Number(attackGain[1])
      const perPoint = gear ? W.WEAPON_DAMAGE * (card.durability ?? 3) : W.ALLY_ATTACK

      hit(amount * perPoint * reach * restTemporary)
      gained = true
    }

    if (healthGain && !skipStats) {
      hit(Number(healthGain[1]) * W.ALLY_HEALTH * reach * restTemporary)
      gained = true
    }

    if (durabilityGain) {
      hit(Number(durabilityGain[1]) * W.EFFECT.durability * (/ each/.test(rest) ? 2 : 1))
      gained = true
    }

    if (useGain) {
      hit(Number(useGain[1]) * W.EFFECT.use * (/artifacts/.test(subject) ? 2 : 1))
      gained = true
    }

    if (energyGain) {
      hit(Number(energyGain[1]) * W.EFFECT.energy)
      gained = true
    }

    if (chronosGain && !/capacity/.test(rest)) {
      hit(Number(chronosGain[1]) * W.EFFECT.chronos * (/this phase/.test(rest) ? 1 : 2))
      gained = true
    }

    for (const keyword of rest.matchAll(KEYWORD_PATTERN)) {
      if (skipStats && card.keywords?.includes(keyword[1] as never)) {
        continue
      }

      const value = W.KEYWORDS[keyword[1] as keyof typeof W.KEYWORDS]

      hit((value.flat + (value.perAttack ?? 0) * 4) * reach * restTemporary * 0.8)
      gained = true
    }

    if (/gets it back/.test(rest)) {
      hit(10)
      gained = true
    }

    if (!gained && /^it$/.test(subject) && /cleave/.test(rest)) {
      hit(16)
    }
  }

  // Taking attack and keywords from enemies.
  for (m of body.matchAll(/(?:loses? |has -|gets? -)(\d+) attack/g)) {
    hit(Number(m[1]) * W.EFFECT.debuffAttack * reachOf(body.slice(0, m.index), context))
  }

  if (/loses? all (its|their) attack/.test(body)) {
    hit(W.EFFECT.zeroAttack * temporary)
  }

  if (/loses? all (its|their) keywords/.test(body)) {
    hit(W.EFFECT.silenceKeywords)
  }

  for (m of body.matchAll(LOSE_KEYWORDS_PATTERN)) {
    hit(m[1].split(/,| and /).length * W.EFFECT.loseKeyword * longer * temporary * 1.5)
  }

  // Durability and energy of the enemy.
  for (m of body.matchAll(/enemy (weapon|armor)[a-z ]*? loses? (\d+) (?:more )?durability/g)) {
    hit(Number(m[2]) * W.EFFECT.durability * 0.8 * (/ each/.test(body) ? 2 : 1))
  }

  for (m of body.matchAll(/(?:enemy hero|rival) loses? (\d+) energy/g)) {
    hit(Number(m[1]) * W.EFFECT.enemyEnergy)
  }

  for (m of body.matchAll(/(?:take|steal) (\d+) energy/g)) {
    hit(Number(m[1]) * W.EFFECT.stealEnergy)
  }

  if (/chronos capacity/.test(body)) {
    hit(/both players/.test(body) ? 0 : W.EFFECT.chronosCapacity)
  }

  // Removal.
  for (m of body.matchAll(/destroys? (?:a |an |the |every )?([^.,;]*)/g)) {
    const target = m[1]

    if (/of yours/.test(target)) {
      hit(-10)
      continue
    }

    if (/sigil/.test(target)) {
      hit(10)
    } else if (/attach|weapon|armor|artifact|trap/.test(target)) {
      hit(W.EFFECT.destroyGear * (/every/.test(m[0]) ? 1.5 : 1))
    } else if (/ally|^it\b/.test(target)) {
      const conditional = /with|whose|that has|random|^it\b/.test(target)

      hit(conditional ? W.EFFECT.destroyAllyConditional : W.EFFECT.destroyAlly)
    } else {
      hit(W.EFFECT.destroyGear)
    }
  }

  if (/(?:that ally|it) is destroyed/.test(body) && !/if there are no allies/.test(body)) {
    hit(W.EFFECT.destroyAlly)
  }

  // Control: stun, freeze, can't attack.
  for (m of body.matchAll(/\b(?:stun|freeze)s? ([^.,;]*)/g)) {
    const target = m[1]

    if (!/what they damage/.test(target)) {
      hit(W.EFFECT.stun * reachOf(target, context) * longer * (/and a random ally next to it/.test(target) ? 1.8 : 1))
    }
  }

  if (/what they damage/.test(body)) {
    hit(20)
  }

  if (/it is frozen|is frozen for/.test(body)) {
    hit(W.EFFECT.stun * 1.2)
  }

  if (/can't attack/.test(body)) {
    hit(
      /^no ally/.test(body)
        ? 10
        : W.EFFECT.stun *
            longer *
            (/or use its ability/.test(body) ? 2 : 1) *
            (/until the end of the next phase/.test(body) ? 1.4 : 1)
    )
  } else if (/can't use its ability/.test(body)) {
    hit(10)
  }

  // Damage over time.
  for (m of body.matchAll(/\b(poison|burn)s? ([^().]*?)\s*\((\d+)\)/g)) {
    const target = m[2]
    const amount = Number(m[3])
    // The damage it deals over its life: a burn hurts `amount` each phase it lasts (3 by default); a poison
    // hurts its amount and drops by 1 each phase (3 → 3 + 2 + 1).
    const phases = Number(/for (\d+) phases/.exec(body)?.[1] ?? BURN_PHASES)
    const total = m[1] === 'burn' ? amount * phases : (amount * (amount + 1)) / 2

    hit(total * W.EFFECT.damage * W.EFFECT.dot * reachOf(target, context))
  }

  if (/and your hero \(\d+\)/.test(body)) {
    hit(-3)
  }

  // Cards.
  for (m of body.matchAll(/(each player |both players )?draws? (a|one|two|three|\d+) cards?/g)) {
    // When both players draw, the rival gets the same cards: only the timing (you choose when) is yours.
    hit(count(m[2]) * W.EFFECT.draw * (m[1] ? W.SHARED_DRAW : 1))
  }

  for (m of body.matchAll(/draw cards until [^(]*\(up to (\d+)\)/g)) {
    hit(Number(m[1]) * W.EFFECT.draw * 0.5)
  }

  if (/draw the (first|top)/.test(body)) {
    hit(/rival's deck/.test(body) ? W.EFFECT.steal : W.EFFECT.tutor)
  }

  if (/put the first [^.]* on top/.test(body)) {
    hit(W.EFFECT.topdeck * (/ and the first /.test(body) ? 2 : 1))
  }

  if (/into play without paying/.test(body)) {
    hit(30)
  }

  if (/returns? to play|comes? back|return(s)? to play/.test(body)) {
    hit(/as this artifact|support slots/.test(body) ? 20 : W.EFFECT.revive * (/random/.test(body) ? 0.8 : 1))
  }

  if (/returns? to your hand|to your hand/.test(body)) {
    hit(/ally of yours to your hand/.test(body) ? 10 : W.EFFECT.recover)
  }

  for (m of body.matchAll(/(?:last (\d+) allies|last ally)[^.]*on top of your deck/g)) {
    hit(count(m[1]) * W.EFFECT.recycle)
  }

  if (/to its owner's hand/.test(body)) {
    hit(W.EFFECT.bounce)
  }

  if (/take control/.test(body)) {
    hit(W.EFFECT.control)
  }

  for (m of body.matchAll(/(\w+ )?discards? (a|\d+) random cards?/g)) {
    // The rival discards (a gain), or you do (a cost: "draw 3 cards, then discard 2").
    const yours = !m[1] || /then |you /.test(m[1])

    hit(count(m[2]) * W.EFFECT.discard * (yours ? -0.6 : /so do you/.test(body) ? 0.2 : 1))
  }

  if (/take a random card from the rival's hand/.test(body)) {
    hit(W.EFFECT.steal)
  }

  if (/banish (?:the last|up to) (\d+)/.test(body)) {
    hit(/enemy discard/.test(body) ? 8 : 0)
  }

  if (/becomes? your prey/.test(body)) {
    hit(W.EFFECT.prey)
  }

  if (/lose their poison and burn/.test(body)) {
    hit(10)
  }

  // Ongoing effects.
  for (m of body.matchAll(/every damage ([^.]*?) takes? is (\d+) lower/g)) {
    const subject = m[1]
    const reach = /your hero/.test(subject) ? 1.5 : reachOf(subject, context)

    hit(Number(m[2]) * W.EFFECT.damageReduction * reach)
  }

  if (/is halved|are halved/.test(body)) {
    hit(15)
  }

  for (m of body.matchAll(/(?:attacks?|you|its attacks)[^.]*? deal (\d+) more damage/g)) {
    const amount = Number(m[1])
    const narrow = /to allies|prey|guardian|enhanced|frozen|for each|for every/.test(body) ? W.CONDITION : 1

    if (card.type === 'weapon' && /with it|its attacks/.test(body)) {
      hit(amount * W.WEAPON_DAMAGE * (card.durability ?? 3) * narrow)
    } else if (/your allies|you deal/.test(body)) {
      hit(amount * W.EFFECT.damageBonus * W.REACH.all * narrow)
    } else {
      hit(amount * W.ALLY_ATTACK * narrow)
    }
  }

  for (m of body.matchAll(/deal (\d+) less damage/g)) {
    hit(Number(m[1]) * W.EFFECT.damageReduction * W.REACH.all)
  }

  if (/cost (\d+) less/.test(body)) {
    hit(W.EFFECT.artifactDiscount)
  }

  if (/stealth is not lost|thorns are of/.test(body)) {
    hit(10)
  }

  // Keywords it has (an aura, or a condition): "your Enhanced allies are Quick", "it has Flying".
  for (m of body.matchAll(HAS_KEYWORD_PATTERN)) {
    const value = W.KEYWORDS[m[1] as keyof typeof W.KEYWORDS]

    hit((value.flat + (value.perAttack ?? 0) * 4) * reachOf(body.slice(0, m.index), context) * 0.8)
  }

  // Effects one or two cards have, each with its own value.
  const special: [RegExp, number][] = [
    [/deal (\d+) instead/, 0],
    [/\bgain (\d+) energy/, 0],
    [/no ally[^.]*can attack/, 10],
    [/discard pile in your hand/, W.EFFECT.recover],
    [/every damage it takes is \d+ higher/, 30],
    [/thorns are of/, 10],
    [/draw as many cards as/, W.EFFECT.draw * 1.8],
    [/sacrifice an ally of yours/, -20],
    [/as much energy/, 15],
    [/its attacks deal [a-z]+ damage/, 8],
    [/discard pile into your deck/, W.EFFECT.recycle],
    [/as much attack/, 30],
    [/damage[^.]*equal to/, 30],
    [/each player banishes/, 0],
    [/double the poison/, 15],
    [/takes no damage from attacks/, 40],
    [/^hack an enemy ally/, 30],
    [/every ally of your discard pile goes back/, W.EFFECT.recycle * 4],
    [/it does nothing until/, 20],
    [/a copy of it in your hand/, 25],
    [/this ally dies/, -30],
    [/can't attach cards/, 8],
    [/if there are no allies, it is destroyed/, -5]
  ]

  for (const [pattern, points] of special) {
    const found = pattern.exec(body)

    if (found) {
      if (pattern.source.startsWith('deal (')) {
        hit(Number(found[1]) * W.EFFECT.damage * 0.3)
      } else if (pattern.source.includes('gain (')) {
        hit(Number(found[1]) * W.EFFECT.energy)
      } else {
        hit(points)
      }
    }
  }

  // Summons: the token's own score.
  for (m of body.matchAll(/summon ([^.,]+)/g)) {
    for (const piece of m[1].split(' and ')) {
      const summoned = /^(a|an|one|two|three|\d+) ([a-z' -]+)$/.exec(piece.trim())

      if (!summoned) {
        continue
      }

      const name = summoned[2].replace(/s$/, '')
      const token = context.findToken?.(name) ?? context.findToken?.(summoned[2])
      const value = token ? cardScore(token).total : W.EFFECT.token

      // A body on the board, like an ally's: out of the effect scale.
      hit((count(summoned[1]) * value * 0.8) / W.EFFECT_SCALE)
    }
  }

  for (m of body.matchAll(/becomes? an? [a-z ]+ally \((\d+)\/(\d+)\)/g)) {
    hit(((Number(m[1]) * W.ALLY_ATTACK + Number(m[2]) * W.ALLY_HEALTH) * 0.7) / W.EFFECT_SCALE)
  }

  return matched ? total : null
}
