import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { damageEnemyHero, isTribe, summonCard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'vorhals-flagellant',
  type: 'ally',
  name: "Vorhal's Flagellant",
  text: 'When another Cultist of yours enters: deal 2 shadow damage to the enemy hero. When it dies: summon a Risen Skeleton.',
  faction: 'void',
  restriction: { factions: ['void'], sides: ['eclipse'] },
  rarity: 'legendary',
  price: 2320,
  cost: 5,
  tribe: 'cultist',
  keywords: ['unique'],
  attack: 6,
  health: 12,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'cultist')) {
      damageEnemyHero(ctx, 2, 'shadow')
    }
  },
  onDeath(ctx) {
    summonCard(ctx, ctx.owner, 'risen-skeleton')
  },
  ai: { value: 7, tags: ['aggro', 'summon'] },
  art: {
    subject:
      "Vorhal's Flagellant: a broad-shouldered elderly woman with light brown skin, snow-white hair in an undercut and a jeweled brow piercing, wearing a crown of thorns, dressed in ash-grey vestments with a rusted censer, swinging a chain flail, with a fierce scowl, gold accents, dark end-of-time void style"
  }
})
