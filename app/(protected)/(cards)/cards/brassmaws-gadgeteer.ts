import { defineCard } from '@/app/(protected)/(cards)/utils/defineCard'
import { buff, isTribe, summonCard } from '@/app/(protected)/(engine)/effects'

export default defineCard({
  id: 'brassmaws-gadgeteer',
  type: 'ally',
  name: "Brassmaw's Gadgeteer",
  text: 'When another Inventor of yours enters: it gains +1 attack and +1 health. When it dies: summon a Cog Drone.',
  faction: 'clockwork',
  restriction: { heroes: ['chancellor-brassmaw'] },
  rarity: 'legendary',
  price: 2320,
  cost: 5,
  tribe: 'inventor',
  keywords: ['shield', 'unique'],
  attack: 5,
  health: 13,
  onAllyEnter(ctx, ally) {
    if (isTribe(ally, 'inventor')) {
      buff(ctx, ally, 1, 1)
    }
  },
  onDeath(ctx) {
    summonCard(ctx, ctx.owner, 'cog-drone')
  },
  ai: { value: 7, tags: ['buff', 'summon', 'tribe'] },
  art: {
    subject:
      "Brassmaw's Gadgeteer: a lanky middle-aged gnome man with sun-weathered bronze skin, honey blond hair in cornrows, a full beard and glowing tattoos on the cheeks, dressed in grease-stained overalls, tinkering with a buzzing gadget, with a sly grin, scarlet accents, steampunk steam era style"
  }
})
