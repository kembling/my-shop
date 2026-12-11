import { useEffect } from 'react'

// Keeps the browser tab title in step with the page being viewed.
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Fennel` : 'Fennel · Fresh market, delivered'
  }, [title])
}
