import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { isSpell, seek } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'serene-rune',
  type: 'attachment',
  subtype: 'rune',
  name: 'Serene Rune',
  text: 'Attach to an ally of yours: it gains +2 attack and +4 health. When it dies, put the first spell of your deck on top of it.',
  faction: 'arcane',
  restriction: { factions: ['arcane'] },
  rarity: 'uncommon',
  price: 160,
  cost: 2,
  attack: 2,
  health: 4,
  targets: ['friendlyAlly'],
  onHostDeath(ctx) {
    seek(ctx, ctx.owner, isSpell, 'top')
  },
  ai: { value: 3, tags: ['buff'] },
  art: {
    subject:
      'Serene Rune: an enchanted rune made of white bone and leather wraps, leaning against a ruined wall, framed by drifting embers, violet accents, mystic healer style'
  }
})
