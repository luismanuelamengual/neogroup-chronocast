import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { draw } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'synaptic-uplink',
  type: 'attachment',
  subtype: 'implant',
  name: 'Synaptic Uplink',
  text: 'Attach to your hero: each time you attach a card to an ally, draw a card.',
  flavor: 'Every new chip pings home. Home always answers.',
  faction: 'neon',
  restriction: { factions: ['neon'] },
  rarity: 'rare',
  price: 320,
  cost: 2,
  targets: [],
  onHero: true,
  onOwnerAttach(ctx) {
    draw(ctx, ctx.owner, 1)
  },
  ai: { value: 3, tags: ['draw'] },
  art: {
    subject:
      'Synaptic Uplink: a sleek chrome implant socketed at the base of a skull, thin glowing fiber cables branching out like neurons toward floating holographic data cards, close-up filling the frame, cyan and magenta accents, neon cyberpunk future style'
  }
})
