import { cpuDeck } from '@/app/(protected)/(campaign)/data/cpuDecks'
import { STAGE_RULES, STAGES_PER_CAMPAIGN } from '@/app/(protected)/(campaign)/data/difficulty'
import { Campaign, StageDefinition } from '@/app/(protected)/(campaign)/models/Campaign'
import { listDeck } from '@/app/(protected)/(campaign)/utils/cpuDeck'

/**
 * Declares a hero's campaign (one file per hero in data/campaigns/): its 10
 * battles get the rules of data/difficulty.ts. A battle without its own deck
 * gets the rival's campaign deck (data/cpuDecks.ts: its strongest, with any
 * card it can use), trimmed in the early battles (the stage's deckPower).
 */
export function defineCampaign(definition: {
  heroId: string
  rewardCardId: string
  stages: StageDefinition[]
}): Campaign {
  if (definition.stages.length !== STAGES_PER_CAMPAIGN) {
    throw new Error(`Campaign "${definition.heroId}": it needs ${STAGES_PER_CAMPAIGN} battles`)
  }

  return {
    heroId: definition.heroId,
    rewardCardId: definition.rewardCardId,
    stages: definition.stages.map((stage, index) => {
      const rules = STAGE_RULES[index]
      const number = index + 1

      return {
        number,
        rival: stage.rival,
        cpuDeck: stage.deck ? listDeck(stage.rival, stage.deck) : cpuDeck(stage.rival, rules.deckPower),
        aiLevel: rules.aiLevel,
        cpuSetup: stage.cpuSetup ?? {},
        playerSetup: stage.playerSetup ?? {},
        gold: rules.gold,
        pack: rules.pack,
        boss: number === STAGES_PER_CAMPAIGN
      }
    })
  }
}
