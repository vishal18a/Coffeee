import React from 'react'
import Conn1 from './Conn1'
import Conn2 from './Conn2'
import Fotter from '../Home/Fotter'
const Conn = () => {
  return (
    <div className='w-full h-full'>

      <div className="imgg h-[650px] w-full flex justify-center items-center border-b overflow-hidden ">
        <img loading="lazy" src="https://i.pinimg.com/1200x/d3/b0/ca/d3b0ca39219eb35a104145ecca2a51ba.jpg" className='w-full h-full object-cover' alt="" />
        <div className="imtter absolute text-[#FFF7F5] m-5 z-10 border-dashed border-2 text-center px-14 py-5">
            <h1 className='font-playfair text-[36px] font-bold'>Join us for a morning ritual</h1>
            <p><i>Crafting moments of warmth and precision in lgevery loaf.</i></p>

        </div>
        <div className="overlay absolute h-[650px] w-full top-0 bg-gradient-to-t to-[transparent] from-[#271310]">

        </div>
      </div>
      <Conn1 />
      <Conn2 />
      <Fotter />
    </div>
  )
}

export default Conn

