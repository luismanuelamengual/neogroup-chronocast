import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buffTribe } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'might-of-light',
  type: 'ability',
  subtype: 'spell',
  name: 'Might of the Wilds',
  text: 'Your Fae gain +2 attack and +3 health.',
  flavor: 'Even shadows step aside.',
  faction: 'arcane',
  restriction: { factions: ['arcane'], sides: ['eclipse'] },
  rarity: 'rare',
  price: 400,
  cost: 3,
  onPlay(ctx) {
    buffTribe(ctx, ctx.owner, 'fae', 2, 3)
  },
  ai: { value: 5, tags: ['buff', 'tribe'] },
  art: {
    subject:
      'Might of the Wilds: a huge glowing fist-shaped aura of raw power, over rooftops at night, bursting toward the viewer, gold accents, mystic healer style'
  }
})
