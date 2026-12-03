import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { gainEnergy } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'serene-saddle',
  type: 'attachment',
  subtype: 'mount',
  name: 'Serene Saddle',
  text: 'Attach to an ally of yours: it gains +1 attack and +4 health. When that ally dies: your hero gains 2 energy.',
  faction: 'primal',
  restriction: { factions: ['primal', 'bronze'] },
  rarity: 'rare',
  price: 350,
  cost: 3,
  keywords: ['guardian'],
  attack: 1,
  health: 4,
  targets: ['friendlyAlly'],
  onHostDeath(ctx) {
    gainEnergy(ctx, ctx.owner, 2)
  },
  ai: { value: 4, tags: ['buff'] },
  art: {
    subject:
      'Serene Saddle: an enchanted saddle made of polished bronze with engraved spirals, half buried in snow, centered and seen from slightly below, crimson accents, mystic healer style'
  }
})
