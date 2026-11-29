import { useEffect } from 'react'

// Keeps a page out of search results while it is a pitch or an example
export default function useNoIndex(content = 'noindex, nofollow') {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = content
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [content])
}
