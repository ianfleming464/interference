import { classicDeck } from './deck'

export const favouritesKey = 'interference.classic-favourites'

export type FavouriteState = {
  ids: string[]
  message: string | null
}

const unavailableMessage = 'Browser storage is unavailable. Favourites will last only until you reload.'

function validIds(values: unknown[]): string[] {
  return classicDeck
    .filter((card) => values.includes(card.id))
    .map((card) => card.id)
}

export function loadFavourites(): FavouriteState {
  let raw: string | null
  try {
    raw = window.localStorage.getItem(favouritesKey)
  } catch {
    return { ids: [], message: unavailableMessage }
  }
  if (raw === null) return { ids: [], message: null }

  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return { ids: [], message: 'Saved favourites could not be read. You can start a new collection.' }
  }

  if (typeof data !== 'object' || data === null || !('version' in data) || data.version !== 1
    || !('ids' in data) || !Array.isArray(data.ids)) {
    return { ids: [], message: 'Saved favourites use an unsupported format. You can start a new collection.' }
  }

  const ids = validIds(data.ids)
  const changed = ids.length !== data.ids.length
  return { ids, message: changed ? 'Some saved favourites were invalid or no longer available and have been skipped.' : null }
}

export function saveFavourites(ids: string[]): string | null {
  try {
    window.localStorage.setItem(favouritesKey, JSON.stringify({ version: 1, ids: validIds(ids) }))
    return null
  } catch {
    return unavailableMessage
  }
}
