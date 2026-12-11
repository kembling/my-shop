import { useEffect, useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage'

/**
 * Works like useState, but the value survives page reloads.
 *
 * - The lazy initialiser (a function passed to useState) reads localStorage
 *   only once, on the first render, not on every render.
 * - The effect writes the value back whenever it changes.
 * - The 'storage' listener keeps several open tabs in sync.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorage(key, initialValue))

  useEffect(() => {
    writeStorage(key, value)
  }, [key, value])

  useEffect(() => {
    function onStorage(event) {
      // key === null means storage was cleared (e.g. "Clear all my data" in
      // another tab), so every hook re-reads and falls back to its default.
      if (event.key === key || event.key === null) setValue(readStorage(key, initialValue))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
    // initialValue is intentionally excluded: callers often pass a new
    // array/object literal each render, which would re-subscribe constantly.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return [value, setValue]
}
