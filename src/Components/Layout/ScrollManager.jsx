import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Al cambiar de pantalla vuelve arriba; si el link trae #ancla, baja hasta esa sección.
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

export default ScrollManager
