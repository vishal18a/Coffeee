import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUtensils } from '@fortawesome/free-solid-svg-icons'

const Ground = () => {
  return (
    <div>
         <div className='pt-[126px] bg-[#FFF9F8] flex flex-col items-center  justify-center'>
        
      <div className="heading text-center flex items-center justify-center py-[96px] flex-col w-fit">
        <h1 className='font-playfair text-[36px] font-bold '>Fresh from the Oven</h1>
        <h6 className='w-[80%] opacity-75'><i>A visual journey through our daily artisanal creations, where each piece is a testament to the slow art of baking.</i></h6>

      </div>

      <div className="holding grid pb-[96px] my-[64px] gap-[32px] items-center justify-center">

       <div className="holdp1  grid md:grid-cols-2 lg:grid-cols-3 px-3 gap-[32px]">
         <div className="img overflow-hidden h-full w-full md:h-[400px] md:w-[400px]">
          <img loading="lazy" src="https://i.pinimg.com/1200x/3f/16/e1/3f16e1dc26d137065dc1b422a3aab480.jpg" className='h-[400px] hover:scale-103 active:scale-99 duration-300  w-[400px] object-cover' alt="" />
        </div>

         <div className="img overflow-hidden md:h-[400px] md:w-[400px]">
          <img loading="lazy" src="https://i.pinimg.com/1200x/dc/5c/b3/dc5cb383832412ae2aef6483abcbf9eb.jpg"  className='h-[400px] hover:scale-103 active:scale-99 duration-300  w-[400px] object-cover'  alt="" />
        </div>

         <div className="img overflow-hidden md:h-[400px] md:w-[400px]">
          <img loading="lazy" src="https://i.pinimg.com/1200x/d1/d3/d7/d1d3d7fe9de2b785034f31f507ac60c5.jpg"  className='h-[400px] hover:scale-103 active:scale-99 duration-300 w-[400px] object-cover'  alt="" />
        </div>
      
          <div className="img overflow-hidden md:h-[400px] md:w-[400px]">
          <img loading="lazy" src="https://i.pinimg.com/1200x/3c/ab/3e/3cab3e6782c8b505c30efc732afb139d.jpg" className='h-[400px] hover:scale-103 active:scale-99 duration-300  w-[400px] object-cover'  alt="" />
        </div>
         <div className="img overflow-hidden md:h-[400px] md:w-[400px]">
          <img loading="lazy" src="https://i.pinimg.com/1200x/70/12/43/7012436aed86f6d9dcac2b56ec640c6b.jpg" className='h-[400px] hover:scale-103 active:scale-99 duration-300  w-[400px] object-cover'  alt="" />
        </div>
         <div className="img bg-[#3E2723] w-[400px] flex flex-col items-center justify-center text-center p-10 text-white ">
           <button className="icon bg-[#FFF8F6]/70 text-[#271310] text-[32px] mb-[20px]  backdrop-blur-[5px] rounded-full h-[70px] w-[70px] transition-transform duration-100 ease-out hover:scale-105 active:scale-95 flex justify-center items-center">
                          <FontAwesomeIcon icon={faUtensils} /> 
          </button>
          <h1 className='font-playfair text-[26px] font-bold'>Sustainably Sourced</h1>
          <p className='opacity-75'>We partner with local regenerative farms for our organic grains and seasonal fruits.</p>

          <button className=' border-[#FFE088] border-1 mt-[20px] text-[#FFE088] hover:bg-[#FFE088] hover:scale-102 active:scale-99  hover:text-[#271310] uppercase tracking-[1px] px-5 py-2'>learn more</button>
        </div>
       </div>
      </div>
      </div>

      
    </div>
  )
}

export default Ground
