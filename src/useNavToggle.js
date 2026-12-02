import { useState } from 'react'

export const useNavToggle = () => {
  const [navOpen, setNavOpen] = useState(false)

  const toggleNav = () => {
    setNavOpen(!navOpen)
  }

  const closeNav = () => {
    setNavOpen(false)
  }

  return {
    navOpen,
    toggleNav,
    closeNav,
    setNavOpen
  }
}
