import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, isTribe, spendCharge } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'totem-of-coal',
  type: 'artifact',
  name: 'Totem of Coal',
  text: 'When a Skyship of yours enters: it gains +1 attack and +2 health. (3 uses)',
  faction: 'clockwork',
  restriction: { factions: ['clockwork'] },
  rarity: 'uncommon',
  price: 180,
  cost: 2,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'skyship')) {
      buff(ctx, ally, 1, 2)
      spendCharge(ctx)
    }
  },
  charges: 3,
  ai: { value: 4, tags: ['buff', 'tribe'] },
  art: {
    subject:
      'Totem of Coal: an ancient totem made of dark yew wood and brass fittings, standing in a ruined temple, dramatic backlight, scarlet accents, steampunk steam era style'
  }
})
