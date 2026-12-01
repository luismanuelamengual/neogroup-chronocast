import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'

export default defineCard({
  id: 'kill-switch',
  type: 'attachment',
  subtype: 'implant',
  name: 'Kill Switch',
  text: "Attach to an enemy ally: it can't use its ability.",
  faction: 'neon',
  restriction: { factions: ['neon'] },
  rarity: 'common',
  price: 60,
  cost: 1,
  targets: ['enemyAlly'],
  silences: true,
  ai: { value: 4, tags: ['removal'] },
  art: {
    subject:
      'Kill Switch: a red emergency switch implant clamped onto a cyborg spine, a warning hologram above it, red accents, neon cyberpunk future style'
  }
})
