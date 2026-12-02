import { describe, expect, it } from 'vitest'
import { ELEMENTS } from '@/app/(protected)/(engine)/models/Element'
import { KEYWORDS } from '@/app/(protected)/(engine)/models/Keyword'
import { helpSections } from '@/app/(protected)/(home)/data/help'
import { LOCALES } from '@/app/i18n/config'
import { createTranslator } from '@/app/i18n/translate'

describe('help page', () => {
  for (const locale of LOCALES) {
    const sections = helpSections(createTranslator(locale))
    const entries = sections.flatMap((section) => section.groups.flatMap((group) => group.entries))
    const idsOf = (sectionId: string, groupId: string) =>
      sections
        .find((section) => section.id === sectionId)!
        .groups.find((group) => group.id === groupId)!
        .entries.map((entry) => entry.id)

    it(`explains every keyword and element (${locale})`, () => {
      expect(idsOf('keywords', 'keywords')).toEqual([...KEYWORDS])
      expect(idsOf('elements', 'elements')).toEqual([...ELEMENTS])
    })

    it(`has every text translated, with its numbers filled in (${locale})`, () => {
      for (const text of [
        ...sections.map((section) => section.title),
        ...sections.flatMap((section) => section.groups.map((group) => group.title)),
        ...entries.flatMap((entry) => [entry.name, entry.text])
      ]) {
        expect(text, text).not.toMatch(/^(help|game)\./)
        expect(text, text).not.toMatch(/\{\w+\}/)
      }
    })
  }

  it('reads the numbers from the rules of the engine', () => {
    const text = (sectionId: string, id: string) =>
      helpSections(createTranslator('en'))
        .find((section) => section.id === sectionId)!
        .groups.flatMap((group) => group.entries)
        .find((entry) => entry.id === id)!.text

    expect(text('elements', 'fire')).toContain('Burning 1 for 2 phases')
    expect(text('rules', 'deck')).toContain('Between 40 and 200 cards')
    expect(text('combat', 'ranged')).toContain('Bow, Crossbow, Blowgun, Sling or Harpoon')
  })
})
