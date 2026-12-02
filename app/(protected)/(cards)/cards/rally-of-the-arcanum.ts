import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffThisPhase, unitAt } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'rally-of-the-arcanum',
  type: 'ability',
  subtype: 'tactic',
  name: 'Rally of the Arcanum',
  text: 'An ally of yours that has an attachment gains +6 attack this phase. Instant.',
  flavor: 'Mages to the tower! Bring your books!',
  faction: 'bronze',
  restriction: { factions: ['bronze', 'arcane'] },
  rarity: 'uncommon',
  price: 140,
  cost: 3,
  speed: 'instant',
  targets: ['friendlyAlly'],
  onPlay(ctx) {
    const unit = unitAt(ctx, ctx.targets[0])

    if (unit?.attachments?.length) {
      buffThisPhase(ctx, unit, 6)
    }
  },
  ai: { value: 3, tags: ['buff'] },
  art: {
    subject:
      'Rally of the Arcanum: a tattered war banner planted in the ground, glowing with rallying light, over rooftops at night, close-up filling the frame, rose pink accents, mage style'
  }
})
