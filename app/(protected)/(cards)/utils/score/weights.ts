import { Element } from '@/app/(protected)/(engine)/models/Element'
import { Keyword } from '@/app/(protected)/(engine)/models/Keyword'
import { Rarity } from '@/app/(protected)/(engine)/models/Rarity'

/**
 * Every number of the card score (utils/score/cardScore.ts): what each stat, keyword, resistance and effect is
 * worth. The scale: 1 point of ally attack is worth 8 and 1 of health 4, so a 3/10 ally is worth 64. Tune the
 * balance here and nowhere else; the score of every card follows.
 */

/** Allies: per point of attack and of health. */
export const ALLY_ATTACK = 10
export const ALLY_HEALTH = 5

/** Weapons: per point of damage over their life (attack × durability), plus per point of attack. */
export const WEAPON_DAMAGE = 2.1
export const WEAPON_ATTACK = 2
/** Weapons whose hero's retaliate doesn't wear them down: about this many points of durability saved. */
export const EFFORTLESS_RETALIATE = 1.5

/** Armors: per point of damage they stop over their life (armor × durability), plus per point of armor. */
export const ARMOR_BLOCK = 4.5
export const ARMOR_POINT = 2

/**
 * Attachments: their attack and health against an ally's. More than 1: they land on an ally already in play (they
 * can attack at once, and the rival can't answer them before), though the ally can die and take them along.
 */
export const ATTACHMENT_SHARE = 1.7

/** Heroes: per point of health. */
export const HERO_HEALTH = 2

/** Keywords of an ally (and of a weapon, armor or attachment that has them). `perAttack` scales with the attack. */
export const KEYWORDS: Record<Keyword, { flat: number; perAttack?: number }> = {
  guardian: { flat: 12 },
  quick: { flat: 6, perAttack: 1 },
  charge: { flat: 6, perAttack: 1 },
  ranged: { flat: 8, perAttack: 1 },
  agile: { flat: 3 },
  flying: { flat: 14 },
  stealth: { flat: 10 },
  frenzy: { flat: 0, perAttack: 6 },
  poison: { flat: 14 },
  lifesteal: { flat: 1, perAttack: 0.5 },
  shield: { flat: 20 },
  thorns: { flat: 0 },
  retaliate: { flat: 4, perAttack: 5 },
  cleave: { flat: 0, perAttack: 4 },
  unique: { flat: -6 },
  echo: { flat: 25 },
  resurge: { flat: 18 }
}

/** Thorns: per point of thorns damage. */
export const THORNS = 4

/** Per element resisted (half damage) and per element it is weak to (double damage). */
export const RESIST = 5
export const WEAK = -5

/** The element of its damage: the extra rule it adds to each hit, per hit (attacks of allies and weapons). */
export const ELEMENT: Record<Element, number> = {
  fire: 4,
  ice: 2,
  lightning: 4,
  shadow: 4,
  light: 4,
  time: 3,
  acid: 4,
  arcane: 2,
  earth: 4,
  sonic: 1,
  water: 4,
  wind: 2
}

/** Speed of the card (allies are normal): instant and fast play before the rival, slow after. */
export const SPEED = { instant: 6, fast: 3, normal: 0, slow: -3 }

/** Spell power: per point (each spell of its owner deals that much more). */
export const SPELL_POWER = 6

/** Share of a draw's value kept when every player draws the same ("each player draws 3 cards"): only the timing is yours. */
export const SHARED_DRAW = 0.2

/** Consume X: per card it banishes from the discard pile (a cost). */
export const CONSUME = -3

/**
 * Every effect of a card's text (and of its ability) is worth this many times its value below. Calibrated so the
 * average ability, artifact and trap gets about as many points per Chronos as the average ally: the values below
 * are in "ally stat" units (1 damage ≈ 1 health of an enemy ally), and an effect does its job at once, without
 * waiting on the board.
 */
export const EFFECT_SCALE = 2.5

/** Effects: what each one is worth once (before the multiplier of its trigger and its reach). */
export const EFFECT = {
  /** Per point of damage to one target. */
  damage: 6.5,
  /** Per point of damage the own hero takes (a cost). */
  selfDamage: -2,
  /** Per point of healing: the hero, an ally. */
  healHero: 4,
  healAlly: 2.5,
  /** Heals completely. */
  healFull: 16,
  /** Per point of durability (weapon or armor) and per use of an artifact. */
  durability: 6,
  use: 6,
  /** Per point of attack taken from an enemy ally for good. */
  debuffAttack: 6,
  /** Takes all the attack of an enemy ally. */
  zeroAttack: 30,
  /** An enemy ally loses all its keywords / some of them. */
  silenceKeywords: 12,
  loseKeyword: 5,
  /** Per card drawn. */
  draw: 20,
  /** Draws a card of a kind (from the deck): a tutor. */
  tutor: 15,
  /** Puts a card of the deck on top (the next draw is known). */
  topdeck: 5,
  /** Per energy gained / taken from the enemy hero / stolen. */
  energy: 8,
  enemyEnergy: 6,
  stealEnergy: 14,
  /** Per Chronos this phase / Chronos capacity taken from the rival. */
  chronos: 18,
  chronosCapacity: 35,
  /** Destroys an enemy ally / with a condition / a weapon, armor, attachment, artifact or trap. */
  destroyAlly: 60,
  destroyAllyConditional: 38,
  destroyGear: 24,
  /** Stun or freeze an enemy ally for a phase; can't attack. */
  stun: 20,
  /**
   * Poison and burn: the share of a point of direct damage that each point they deal over time is worth (it comes
   * later, and the target can be healed or die first).
   */
  dot: 0.85,
  /** An ally comes back from the discard pile: to play / to the hand / to the deck. */
  revive: 50,
  recover: 20,
  recycle: 6,
  /** Returns an enemy ally to its owner's hand. */
  bounce: 28,
  /** Takes control of an enemy ally for a while. */
  control: 50,
  /** The rival discards a random card. */
  discard: 15,
  /** Takes a random card of the rival's hand / the top card of its deck. */
  steal: 20,
  /** Makes an enemy ally a Prey: it takes more ranged damage and can't move while it lasts. */
  prey: 8,
  /** Per point of damage taken away from every hit (continuous). */
  damageReduction: 10,
  /** Per point of extra damage of every attack (continuous). */
  damageBonus: 8,
  /** Artifacts cost less (continuous). */
  artifactDiscount: 25,
  /** Summons a token with no stats known (the token's own score is used when it is in the catalog). */
  token: 30,
  /** Something the scorer can't read: a default value, and the card is flagged to review it. */
  unknown: 10
}

/**
 * How many times an effect happens, by its trigger. Ones that repeat (each phase, each attack) are worth
 * several plays; ones that may not happen (when it dies) a bit less.
 */
export const TRIGGER = {
  play: 1,
  enter: 1,
  death: 0.8,
  attack: 1.8,
  /** Each phase: about this many phases (artifacts with uses: their uses). */
  phase: 3,
  /** When another ally of yours enters, an enemy is summoned, an ally dies... */
  event: 1.5,
  /** Channel: each spell its owner casts. */
  channel: 2,
  /** After it takes damage. */
  damaged: 1.5,
  /** When it kills an ally, a trap goes off... */
  rare: 1,
  /** When the hero attacks with the weapon: this share of its durability. */
  weaponHit: 0.7,
  /** An ongoing effect (an aura, a reduction). */
  static: 1
}

/** What reach does to an effect: every enemy ally is worth this many single targets, and so on. */
export const REACH = {
  single: 1,
  random: 0.8,
  hero: 0.7,
  self: 0.9,
  all: 2.5,
  neighbors: 1.4,
  /** Only some of your allies (a tribe, the Enhanced ones). */
  tribe: 1.5,
  /** Every ally, yours too. */
  both: 0.6,
  /** Only allies that already meet a condition (the frozen ones, a Prey). */
  conditional: 1.2
}

/** Conditions: an effect with an "if" happens less; one "for each" something more; "this phase" is temporary. */
export const CONDITION = 0.6
export const FOR_EACH = 2
export const THIS_PHASE = 0.6
/** Several phases (stun for two phases, burn for N phases). */
export const LONGER = 1.6

/**
 * Active abilities: how much a use is worth over the game (it repeats), less what each use costs. An artifact's is
 * worth more than an ally's: it takes no attack and it is harder to get rid of.
 */
export const ABILITY_USES = { ally: 1.5, artifact: 2, hero: 3 }
/** Per Chronos / energy each use costs (a share of the effect it takes away). */
export const ABILITY_COST = { chronos: 0.2, energy: 0.15 }
/**
 * Energy is scarce (1 per phase, shared with the hero's ability): an ally's or an artifact's ability that costs more
 * energy than this can't be used every phase, so its uses go down in proportion (3⚡: 2/3).
 */
export const ENERGY_PER_USE = 2
/**
 * An ally that uses its ability doesn't attack: each use loses this share of what its attack would deal (an attack
 * of its attack's damage to an enemy slot). Unless it has `keepsAttack`.
 */
export const ABILITY_LOST_ATTACK = 0.15
/** Whatever the attack it loses, an ally's ability keeps at least this share of its value (it is an option). */
export const ABILITY_MIN_SHARE = 0.5
/** Per point of damage an ability asks of its own hero (`heroCost`), per use. */
export const ABILITY_HERO_COST = 2
/** An artifact's ability that spends a use (`spendsUse`): its uses are worth this share per use it has (at most 1). */
export const ABILITY_SPENT_USE = 0.25

/**
 * Card points each Chronos of cost pays for, by rarity: the rarer the card, the more power it fits in each
 * Chronos. A common worth 90 costs 90 / 30 = 3; the same card as a legendary, 90 / 48 ≈ 2.
 */
export const POINTS_PER_CHRONO: Record<Rarity, number> = {
  common: 30,
  uncommon: 34,
  rare: 38,
  epic: 43,
  legendary: 48,
  exotic: 53,
  mythic: 58
}
