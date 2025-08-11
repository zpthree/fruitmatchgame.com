import { useLocation } from '@remix-run/react'
import { load, trackPageview } from 'fathom-client'
import { useEffect } from 'react'

const Fathom = () => {
  const location = useLocation()

  useEffect(() => {
    load('IIHJSJJA', {
      includedDomains: ['fruitmatchgame.com', 'www.fruitmatchgame.com'],
    })
  }, [])

  useEffect(() => {
    trackPageview()
  }, [location.pathname, location.search])

  return null
}

export default Fathom