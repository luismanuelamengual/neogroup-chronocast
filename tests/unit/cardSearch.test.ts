import '@/app/(protected)/(cards)/utils/catalog'
import { describe, expect, it } from 'vitest'
import { EMPTY_FILTER, matchesFilter, matchesSearch } from '@/app/(protected)/(collection)/utils/filters'
import { getCard } from '@/app/(protected)/(engine)/utils/registry'

describe('the card search', () => {
  const varro = getCard('legate-varro')

  it('finds a card by its English and its Spanish name', () => {
    expect(matchesSearch(varro, 'Legate')).toBe(true)
    expect(matchesSearch(varro, 'Legado')).toBe(true)
    expect(matchesFilter(varro, { ...EMPTY_FILTER, search: 'Legado' }, 1)).toBe(true)
  })

  it('ignores case and accents', () => {
    expect(matchesSearch(varro, 'legado varro')).toBe(true)
    expect(matchesSearch(varro, 'LÉGADO')).toBe(true)
    expect(matchesSearch(varro, 'instantanea')).toBe(true)
  })

  it('finds by the rules text in either language', () => {
    expect(matchesSearch(varro, 'Legionarios')).toBe(true)
    expect(matchesSearch(varro, 'zzz-no-match')).toBe(false)
  })
})
