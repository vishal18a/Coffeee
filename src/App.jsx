import React from 'react'
import Nav from './Nav'
import { Routes, Route } from 'react-router-dom'
import { useNavToggle } from './useNavToggle'
import Home from './collection/Home/Home'
import Menu from './collection/Menu/Menu'
import Os from './collection/OurStory/Os'
import Gall from './collection/Gallery/Gall'
import Conn from './collection/Contact/Conn'

const App = () => {
  const { navOpen, toggleNav, closeNav } = useNavToggle()

  return (
    <div>
      <Nav navOpen={navOpen} toggleNav={toggleNav} closeNav={closeNav} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/our-story' element={<Os />} />
        <Route path='/gall' element={<Gall />} />
        <Route path='/contact' element={<Conn />} />
    
      </Routes>
    </div>
  )
}

export default App
