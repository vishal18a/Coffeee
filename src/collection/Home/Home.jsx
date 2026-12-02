import React from 'react'
import Hero2 from './Hero2'
import Hero3 from './Hero3'
import Hero4 from './Hero4'
import Fotter from './Fotter'
const Home = () => {
  return (
  <div className='min-h-screen flex flex-col items-center md:pt-[0] pt-[50px] w-full' >
     <div className="Hero relative flex items-center gap-[16px] justify-center h-full w-full">
      <div className="imm overflow-hidden h-[700px]  w-full">
        <img loading="lazy" src="https://images.pexels.com/photos/38456849/pexels-photo-38456849.jpeg" className='h-full w-full object-cover' alt="" />
        <div className="div absolute h-full top-0 w-full backdrop-blur-[5px]"></div>
      </div>

      <div className="box absolute flex flex-col gap-[24px] p-5 text-[#FFF7F5] md:items-center md:justify-center md:text-center">
        <div className="img shadow-lg h-[155px] w-[155px] overflow-hidden bg-[#803E26]/50 p-2  ">
          <img loading="lazy" src="https://i.pinimg.com/736x/c7/05/29/c705292f75aa67a2a1e1041e21a05189.jpg" className='object-cover' alt="" />
        </div>

        <div className="jhea font-[Playfair_Display] text-[36px] leading-[38px] md:text-[46px] md:leading-[48px]">
          <h1>Crafted in Light,</h1>
        <h1>Perfected in Time</h1>
        </div>
        <p className=' md:w-[80%]  tracking-[1px]'>Experience the slow art of traditional sourdough and delicate patisserie, born from the warmth of our hearth to your morning table.</p>

        <div className="bbtn  tracking-[2px] md:flex grid gap-[32px]  ">
          <button className='px-7 py-3 bg-[#FED65B] uppercase '>explore more</button>
          <button className='border-white border px-7 py-3 uppercase  text-white '>Visit  our bakery</button>

        </div>
      </div>
     </div>

     <Hero2/>
     <Hero3/>
     <Hero4/>
     <Fotter/>
  </div>
  )
}

export default Home

