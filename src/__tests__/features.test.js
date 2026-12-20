import { describe, it, expect } from 'vitest'
import { toggleFavouriteIds } from '../features.js'

describe('toggleFavouriteIds', () => {
  it('adds an item that is not a favourite yet', () => {
    expect(toggleFavouriteIds(['a'], 'b')).toEqual(['a', 'b'])
  })

  it('removes an item that is already a favourite', () => {
    expect(toggleFavouriteIds(['a', 'b'], 'a')).toEqual(['b'])
  })

  it('goes back to the start when toggled twice', () => {
    const once = toggleFavouriteIds(['a'], 'b')
    expect(toggleFavouriteIds(once, 'b')).toEqual(['a'])
  })
})
