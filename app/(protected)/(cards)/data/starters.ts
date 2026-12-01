import { DeckList } from '@/app/(protected)/(engine)/models/DeckList'

/**
 * The starter heroes and their starter packs (docs/PLAN.md, section 6.2): the
 * hero plus 39 common cards it can use, at most 4 copies each (only commons,
 * so the first deck is the plain base of the game and every better card is
 * earned). Hand-built (not random) so each one is a playable deck with a cost
 * curve.
 */
const STARTER_LISTS: Record<string, [string, number][]> = {
  'legate-varro': [
    ['loyal-charioteer', 3],
    ['augur-of-the-laurel', 3],
    ['bloodsworn-cutthroat', 3],
    ['unyielding-charioteer', 3],
    ['slinger-of-the-sun-temple', 3],
    ['wandering-wanderer', 2],
    ['legion-smith', 2],
    ['rally-of-steel', 3],
    ['imperial-horn', 3],
    ['lance-of-the-wilds', 2],
    ['sharp-crossbow', 2],
    ['cleaver-of-valor', 1],
    ['plate-of-steel', 2],
    ['flickering-ward', 1],
    ['faithful-amulet', 2],
    ['tonic-of-the-wanderer', 2],
    ['solar-idol', 1],
    ['courage-of-the-last-stand', 1]
  ],
  'ilyra-starweaver': [
    ['enchantress-of-the-tower', 3],
    ['enchanted-cryomancer', 3],
    ['ethereal-apprentice', 3],
    ['tower-apprentice', 3],
    ['volatile-runecarver', 3],
    ['mana-bound-pyromancer', 2],
    ['scavenger-of-storms', 2],
    ['slash-of-the-last-stand', 3],
    ['flickering-bolt', 3],
    ['flickering-stance', 2],
    ['focus-of-lightning', 2],
    ['scepter-of-flame', 1],
    ['flickering-ward', 2],
    ['frozen-ward', 1],
    ['mana-bound-mine', 2],
    ['tonic-of-the-wanderer', 2],
    ['implant-of-the-quarry', 1],
    ['frost-of-the-arcanum', 1]
  ],
  'kora-wildfang': [
    ['armored-fortune-teller', 3],
    ['amber-eyed-wolf-pup', 3],
    ['dire-wolf-of-amber', 3],
    ['dire-wolf-of-the-fang', 3],
    ['wandering-wanderer', 3],
    ['crooked-moon-wolf', 2],
    ['feral-healer', 2],
    ['empowerment-of-the-dawnbell', 3],
    ['koras-hunting-call', 2],
    ['summons-of-the-wilds', 1],
    ['tracking-horn', 2],
    ['longbow-of-the-hawk', 2],
    ['sharp-crossbow', 1],
    ['stray-leather-coat', 2],
    ['flickering-ward', 1],
    ['implant-of-the-quarry', 2],
    ['solar-idol', 2],
    ['snare-of-the-wilds', 1],
    ['hunters-snare', 1]
  ]
}

/** The heroes a new player chooses from. */
export const STARTER_HERO_IDS = Object.keys(STARTER_LISTS)

export function starterDeck(heroId: string): DeckList {
  const list = STARTER_LISTS[heroId]

  if (!list) {
    throw new Error(`"${heroId}" is not a starter hero`)
  }

  return { heroId, cards: list.flatMap(([cardId, count]) => Array.from({ length: count }, () => cardId)) }
}
