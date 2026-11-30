import { useEffect, useState } from 'react'
import { CV_URL } from '../config'

// Returns true only when a real PDF exists at CV_URL.
// (Dev servers answer missing files with index.html, so we check the content type.)
export function useCvAvailable() {
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch(CV_URL, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || ''
        if (!cancelled) setAvailable(res.ok && type.includes('pdf'))
      })
      .catch(() => {
        if (!cancelled) setAvailable(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return available
}
