import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://atlas-quantum.net'

const KNOWN_PATHS = [
  '/',
  '/features/',
  '/how-it-works/',
  '/ai-trading/',
  '/contact/',
  '/register/',
  '/faq/',
  '/atlas-quantum-review/',
  '/privacy-policy/',
  '/terms-and-conditions/',
  '/risk-disclaimer/',
  '/thank-you/',
]

export default function usePageMeta({ title, description }) {
  const { pathname } = useLocation()

  useEffect(() => {
    if (title) document.title = title

    if (description) {
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('name', 'description')
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', description)
    }

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }

    if (KNOWN_PATHS.includes(pathname)) {
      canonical.setAttribute('href', `${SITE_URL}${pathname}`)
    } else {
      canonical.remove()
    }
  }, [title, description, pathname])
}
