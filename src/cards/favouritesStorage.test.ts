import { describe, expect, it, vi } from 'vitest'
import { favouritesKey, loadFavourites, saveFavourites } from './favouritesStorage'

describe('favourites storage', () => {
  it('starts empty and round-trips valid card IDs without storing prompt text', () => {
    expect(loadFavourites()).toEqual({ ids: [], message: null })
    expect(saveFavourites(['perspective-01', 'technique-20'])).toBeNull()
    expect(loadFavourites()).toEqual({ ids: ['perspective-01', 'technique-20'], message: null })
    expect(JSON.parse(window.localStorage.getItem(favouritesKey) ?? '')).toEqual({
      version: 1, ids: ['perspective-01', 'technique-20'],
    })
  })

  it.each(['decay-01', 'distance-01'])('persists new-category card %s alongside existing pins', (id) => {
    expect(saveFavourites(['perspective-01', id])).toBeNull()
    expect(loadFavourites()).toEqual({ ids: ['perspective-01', id], message: null })
  })

  it('ignores unknown, non-string and duplicate IDs while restoring available favourites', () => {
    window.localStorage.setItem(favouritesKey, JSON.stringify({
      version: 1, ids: ['perspective-01', null, 2, 'missing-card', 'perspective-01', 'limitation-02'],
    }))
    expect(loadFavourites()).toEqual({
      ids: ['perspective-01', 'limitation-02'], message: expect.stringContaining('skipped'),
    })
  })

  it.each(['{broken', 'null', '[]', '1', '"text"', '{"version":2,"ids":[]}', '{"version":1,"ids":"bad"}', '{}'])(
    'recovers from invalid or unsupported data: %s', (raw) => {
      window.localStorage.setItem(favouritesKey, raw)
      expect(loadFavourites()).toEqual({ ids: [], message: expect.any(String) })
      // Reading is non-destructive; only a deliberate user action writes replacement data.
      expect(window.localStorage.getItem(favouritesKey)).toBe(raw)
    },
  )

  it('handles a blocked storage getter', () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => { throw new DOMException('Denied', 'SecurityError') })
    expect(loadFavourites()).toEqual({ ids: [], message: expect.stringContaining('only until you reload') })
    expect(saveFavourites(['perspective-01'])).toContain('only until you reload')
  })

  it('handles read failures and write quota failures without touching other storage', () => {
    window.localStorage.setItem('another-feature', 'keep')
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new DOMException('Denied', 'SecurityError') })
    expect(loadFavourites().message).toContain('unavailable')
    vi.restoreAllMocks()

    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new DOMException('Full', 'QuotaExceededError') })
    expect(saveFavourites(['perspective-01'])).toContain('only until you reload')
    expect(window.localStorage.getItem('another-feature')).toBe('keep')
  })

  it('sanitises IDs before saving', () => {
    saveFavourites(['unknown', 'technique-01', 'technique-01'])
    expect(loadFavourites()).toEqual({ ids: ['technique-01'], message: null })
  })
})
