import { describe, expect, it } from 'vitest'
import { getPublicName, getRealPublicName } from '@/app/utils/users'

describe('public names', () => {
  const user = { id: 7, name: 'Luis', lastName: 'amengual', nickname: 'Rey del Caos' }

  it('shows the nickname where it is allowed (lobby, battle)', () => {
    expect(getPublicName(user)).toBe('Rey del Caos')
  })

  it('never shows the nickname in the ranking', () => {
    expect(getRealPublicName(user)).toBe('Luis A.')
  })

  it('falls back to the name alone and then to the id', () => {
    expect(getRealPublicName({ id: 7, name: 'Luis', lastName: '' })).toBe('Luis')
    expect(getRealPublicName({ id: 7, name: null, lastName: null })).toBe('#7')
  })
})
