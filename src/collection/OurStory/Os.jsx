import React from 'react'
import Os1 from './Os1'
import Os2 from './Os2'
import Os3 from './Os3'
import Os4 from './Os4'
import Fotter from '../Home/Fotter'
const Coll = () => {
  return (
    <div className=''>
         <div className="Hero flex items-center gap-[16px] justify-start h-full w-full">
      <div className="imm overflow-hidden relative h-[600px] w-full">
        <img loading="lazy" src="https://images.pexels.com/photos/38456849/pexels-photo-38456849.jpeg" className='h-[700px] w-full object-cover' alt="" />
        <div className="div absolute h-[600px] w-full top-0  backdrop-blur-[5px]"></div>
      </div>

      <div className="box absolute flex flex-col gap-[24px] z-100 text-[#FFF7F5] p-[32px] md:p-[64px] text-left">
       

        <div className="jhea font-[Playfair_Display]  text-[42px] leading-[48px]">
          <h6 className='font-sans uppercase text-[14px] tracking-[2px] p-1 text-[#EAC977]'>Est. 1984</h6>
         <div className="heading font-bold">
           <h1>Crafted by hand,</h1>
        <h1>perfected by time.</h1>
         </div>
        </div>
               <p className='w-[80%] tracking-[1px] opacity-70'>In the heart of the morning, where flour meets fire, Lumière was born from a singular passion for the ancient art of slow fermentation.</p>
    
      </div>
         </div>
      <Os1/>
      <Os2/>
      <Os3/>
      <Os4/> 
      <Fotter/> 

    </div>
  )
}

export default Coll

