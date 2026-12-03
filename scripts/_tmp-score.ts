import { ALL_CARDS } from '@/app/(protected)/(cards)/utils/catalog'
import { scoreOf } from '@/app/(protected)/(cards)/utils/score/scores'
for (const id of ['poisoned-gift']) { const c = ALL_CARDS.find(x=>x.id===id)!; console.log(JSON.stringify(scoreOf(c), null, 1)) }
