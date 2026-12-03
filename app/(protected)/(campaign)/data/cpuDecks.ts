import { listDeck, poolDeck } from '@/app/(protected)/(campaign)/utils/cpuDeck'
import { scoreOf } from '@/app/(protected)/(cards)/utils/score/scores'
import { MAX_COPIES, MAX_UNIQUE_COPIES } from '@/app/(protected)/(engine)/data/rules'
import { DeckList } from '@/app/(protected)/(engine)/models/DeckList'
import { RARITIES } from '@/app/(protected)/(engine)/models/Rarity'
import { getCard } from '@/app/(protected)/(engine)/utils/registry'

/** Cards in a deck besides the hero. */
const DECK_CARDS = 39

/**
 * The computer's deck for each rival of the campaigns (every battle of every
 * campaign plays it, unless the stage brings its own): 39 cards from the
 * hero's whole pool, any rarity, without campaign rewards nor other bosses'
 * cards. Built by searching AI-against-AI matches against every hero's basic
 * deck (data/heroDecks.ts): each one wins far more than its basic deck.
 */
export const CPU_DECK_LISTS: Record<string, [string, number][]> = {
  // Tempo with legendary 4-5 drops (Prophet, Ridge Render, Cryomancer), epic artifacts for Blueprint and burn.
  'ada-copperwick': [
    ['cursebound-acolyte', 4],
    ['ethereal-runecarver', 2],
    ['torque-wrench', 1],
    ['shadow-tithe', 1],
    ['bold-blessing', 3],
    ['gear-reliquary', 3],
    ['stray-strike', 2],
    ['dormant-sentinel', 2],
    ['flaming-oil', 3],
    ['prophet-of-the-labyrinth', 4],
    ['ridge-render', 3],
    ['riveted-tick', 4],
    ['ashen-pyromancer', 2],
    ['learned-cryomancer', 4],
    ['pickaxe-of-lost-time', 1]
  ],
  // Big bodies: Chimeras and 6-cost Balloon Scouts, ramped by Tribute, with Prayer Staffs and armor.
  'caelus-the-usurper': [
    ['chrome-medic', 2],
    ['ethereal-runecarver', 1],
    ['retreat-order', 2],
    ['shadow-tithe', 1],
    ['blast-of-thorns', 3],
    ['forest-wrath-mantle', 3],
    ['cutlass-of-the-long-road', 1],
    ['devout-pythia', 3],
    ['grave-tyrant', 1],
    ['obelisk-of-flame', 2],
    ['spark-of-dusk', 3],
    ['taurons-prophet', 1],
    ['ashen-pyromancer', 3],
    ['chimera-of-the-shieldwall', 4],
    ['learned-cryomancer', 2],
    ['balloon-scout-of-the-foundry', 3],
    ['devout-prayer-staff', 4]
  ],
  // Wide board of healers and 5-drops, legendary armor, Riveted Tick and its Gadgeteer.
  'chancellor-brassmaw': [
    ['chrome-medic', 3],
    ['ethereal-runecarver', 3],
    ['learned-wyvern', 1],
    ['retreat-order', 2],
    ['bold-blessing', 2],
    ['scrap-down', 2],
    ['forest-wrath-mantle', 3],
    ['brassmaws-gadgeteer', 1],
    ['devout-pythia', 4],
    ['grave-tyrant', 1],
    ['obelisk-of-flame', 1],
    ['prototype-zero', 1],
    ['riveted-tick', 3],
    ['acolyte-of-spirits', 4],
    ['ashen-pyromancer', 3],
    ['learned-cryomancer', 3],
    ['pickaxe-of-lost-time', 2]
  ],
  // Spell-heavy arcane: Orbs and Scepters of Storms, Blast and Tempest of the Arcanum, legendary allies.
  'ilyra-starweaver': [
    ['tower-apprentice', 3],
    ['ethereal-runecarver', 3],
    ['scepter-of-storms', 2],
    ['bold-blessing', 3],
    ['bold-traveler-cloak', 2],
    ['insight-of-still-waters', 1],
    ['orb-of-storms', 4],
    ['relentless-rune', 3],
    ['stray-strike', 1],
    ['blast-of-the-arcanum', 3],
    ['prophet-of-the-labyrinth', 3],
    ['ridge-render', 3],
    ['ashen-pyromancer', 2],
    ['bounty-hunter-of-flame', 1],
    ['learned-cryomancer', 3],
    ['tempest-of-the-arcanum', 2]
  ],
  // Traps (Net of Ice) for its energy, Fireballs and Tracking Daggers behind cheap allies.
  'kora-wildfang': [
    ['cursebound-acolyte', 4],
    ['ethereal-runecarver', 4],
    ['plate-of-steel', 1],
    ['bold-blessing', 3],
    ['net-of-ice', 4],
    ['pain-for-power', 1],
    ['blazing-fireball', 4],
    ['prophet-of-the-labyrinth', 3],
    ['ridge-render', 1],
    ['acolyte-of-spirits', 3],
    ['ashen-pyromancer', 3],
    ['learned-cryomancer', 2],
    ['temple-keeper-of-the-sun-temple', 3],
    ['tracking-dagger', 3]
  ],
  // Phalanx wall: bronze phalanxes, armor and weapons, buffed by Testudo.
  'legate-varro': [
    ['spirit-bound-bell', 3],
    ['altar-of-the-shieldwall', 1],
    ['plate-of-steel', 4],
    ['barrage-of-the-hawk', 2],
    ['bloodclock', 4],
    ['stray-strike', 3],
    ['executioners-gauntlets', 1],
    ['phalanx-of-bronze', 3],
    ['ridge-render', 2],
    ['scavenger-of-the-rift', 3],
    ['warpick-of-iron', 2],
    ['bold-gust', 3],
    ['learned-cryomancer', 2],
    ['phalanx-of-the-legion', 3],
    ['temple-keeper-of-the-sun-temple', 3]
  ],
  // Board control: cheap allies, Arcane Mines and arcane spells, with Chimeras to finish after the freeze.
  'malachar-the-unmade': [
    ['tower-apprentice', 4],
    ['chrome-medic', 4],
    ['learned-wyvern', 2],
    ['arcane-mine', 3],
    ['shadow-tithe', 1],
    ['forest-wrath-mantle', 3],
    ['blast-of-the-arcanum', 2],
    ['devout-pythia', 3],
    ['flickering-mantle', 1],
    ['scavenger-of-the-rift', 2],
    ['spark-of-dusk', 1],
    ['acolyte-of-spirits', 3],
    ['ashen-pyromancer', 3],
    ['chimera-of-the-shieldwall', 4],
    ['forked-lightning', 1],
    ['tempest-of-the-arcanum', 2]
  ],
  // Removal-heavy void control (Hex, Grim Shot, Clan Moon) and sturdy allies Unholy Rising brings back.
  'morgrath-lich-abbot': [
    ['chrome-medic', 3],
    ['learned-wyvern', 1],
    ['retreat-order', 1],
    ['blast-of-thorns', 3],
    ['bold-blessing', 1],
    ['forest-wrath-mantle', 4],
    ['grim-shot', 3],
    ['hex-of-runes', 3],
    ['stalking-blight', 1],
    ['battle-scarred-sentinel', 4],
    ['blazing-strike', 1],
    ['clan-moon', 3],
    ['grave-tyrant', 1],
    ['obelisk-of-flame', 2],
    ['rot-wave', 1],
    ['ghoul-of-mercy', 3],
    ['learned-cryomancer', 2],
    ['balloon-scout-of-the-foundry', 2]
  ],
  // Midrange of legendary 5-drops and Tracking Daggers, enemies weakened by Total Weakening.
  'nyx-hollowsong': [
    ['chief-mechanic', 1],
    ['cursebound-acolyte', 3],
    ['hex-of-steel', 2],
    ['plate-of-steel', 2],
    ['bold-blessing', 3],
    ['bold-traveler-cloak', 2],
    ['hollow-vision', 2],
    ['dawns-hope', 2],
    ['harpoon-of-the-ambush', 1],
    ['prophet-of-the-labyrinth', 3],
    ['standard-bearer-of-the-last-stand', 2],
    ['ashen-pyromancer', 4],
    ['bounty-hunter-of-the-rift', 1],
    ['clever-chrononaut', 3],
    ['learned-cryomancer', 1],
    ['ritualist-of-ash', 3],
    ['vorhals-spike', 1],
    ['tracking-dagger', 3]
  ],
  // Weapons and big beasts (Pterodons, Balloon Scouts) to grow with Ancestral Growth.
  'ooma-bonewhisper': [
    ['chrome-medic', 1],
    ['retreat-order', 4],
    ['armored-mace', 4],
    ['shadow-tithe', 1],
    ['crimson-moon', 2],
    ['net-of-the-pack', 2],
    ['armored-dune-worm', 1],
    ['battle-scarred-sentinel', 3],
    ['devout-pythia', 4],
    ['grave-tyrant', 1],
    ['scavenger-of-the-rift', 1],
    ['wild-crossbow', 4],
    ['bold-gust', 3],
    ['tar-soaked-pterodon', 4],
    ['balloon-scout-of-the-foundry', 4]
  ],
  // Discard pressure plus Virus of Dusk and a curve of epic 5-drops.
  'queen-static': [
    ['chrome-medic', 3],
    ['retreat-order', 4],
    ['armored-mace', 3],
    ['blast-of-thorns', 1],
    ['blazing-daze', 1],
    ['insight-of-still-waters', 2],
    ['virus-of-dusk', 4],
    ['battle-scarred-sentinel', 2],
    ['devout-pythia', 4],
    ['scavenger-of-the-rift', 2],
    ['ashen-pyromancer', 2],
    ['cave-bear-of-the-hunt-moon', 1],
    ['chimera-of-the-shieldwall', 4],
    ['mercenary-of-borrowed-hours', 3],
    ['balloon-scout-of-the-foundry', 3]
  ],
  // Stealth aggro: legendary allies, heavy armor and its Nightwire Blaster under Ghost Protocol.
  'vex-nightwire': [
    ['cursebound-acolyte', 3],
    ['ethereal-runecarver', 2],
    ['plate-of-steel', 3],
    ['blazing-daze', 4],
    ['insight-of-still-waters', 3],
    ['kades-cleaver', 1],
    ['patient-vest', 1],
    ['stray-strike', 2],
    ['prophet-of-the-labyrinth', 3],
    ['ridge-render', 2],
    ['scholarly-pyromancer', 1],
    ['vexs-sling', 1],
    ['ashen-pyromancer', 3],
    ['counterstrike-mesh', 3],
    ['learned-cryomancer', 4],
    ['timeless-icicle', 3]
  ]
}

/**
 * A rival's campaign deck. With `kept` below 39 it is a trimmed version, for
 * the early battles: it keeps only that many copies of the full deck, its
 * weakest ones (the lowest rarity and score first), and the rest of the deck
 * is a random deck of the rival's common cards (utils/cpuDeck.ts).
 */
export function cpuDeck(heroId: string, kept: number = DECK_CARDS): DeckList {
  const list = CPU_DECK_LISTS[heroId]

  if (!list) {
    throw new Error(`No campaign deck for "${heroId}" (data/cpuDecks.ts)`)
  }

  const full = listDeck(heroId, list)

  if (kept >= DECK_CARDS) {
    return full
  }

  const strength = (id: string) => {
    const card = getCard(id)

    return RARITIES.indexOf(card.rarity) * 1000 + scoreOf(card).total
  }

  const sorted = [...full.cards].sort((a, b) => strength(a) - strength(b) || a.localeCompare(b))
  const cards = sorted.slice(0, kept)
  const copies = (id: string) => cards.filter((cardId) => cardId === id).length

  // A random deck of its common cards first; if the copy limits leave it short, the rest of the full deck.
  for (const id of [...poolDeck(heroId, 'common', heroId.length).cards, ...sorted.slice(kept)]) {
    const max = getCard(id).keywords?.includes('unique') ? MAX_UNIQUE_COPIES : MAX_COPIES

    if (cards.length < DECK_CARDS && copies(id) < max) {
      cards.push(id)
    }
  }

  return { heroId, cards }
}
