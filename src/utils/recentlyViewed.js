import { readStorage, writeStorage } from './storage'
import { STORAGE_KEYS } from './constants'

const MAX = 12

/**
 * Recently viewed products, newest first, stored as ids.
 * recordView() writes straight to localStorage (it doesn't need to trigger
 * a re-render), and readRecentlyViewed() is read once when a rail mounts.
 */
export function recordView(id) {
  const ids = readStorage(STORAGE_KEYS.recentlyViewed, []).filter((x) => x !== id)
  writeStorage(STORAGE_KEYS.recentlyViewed, [id, ...ids].slice(0, MAX))
}

export function readRecentlyViewed() {
  return readStorage(STORAGE_KEYS.recentlyViewed, [])
}
