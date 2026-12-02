import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
const Hero2 = () => {
  return (
    <div className=' flex items-center justify-center py-[34px] md:py-[64px]'>
       <div className="img-t w-full  h-full md:h-[600px]  md:p-[48px]  items-center justify-center flex flex-col md:flex-row gap-[26px] md:gap-[48px]">
         <div className="imgt w-full relative p-5 ">
            <div className="img md:m-5 md:h-[600px] w-full overflow-hidden">
                <img loading="lazy" src="https://i.pinimg.com/736x/df/03/9b/df039b6b607027aaa2796464fee3b1f3.jpg" className=' w-full h-full object-cover' alt="" />
            </div>
               <div className="imt bottom-0 absolute flex flex-col bg-[#F2DED9]/20  shadow-lg font-geomini rounded-lg backdrop-blur-[5px] right-10 px-3 py-3 md:px-15 md:py-5 md:text-[18px] w-fit">
                <i>"Patience is our</i>
                <i>primary ingredient."</i>
               </div>
         </div>

         <div className="imggt md:px-10  px-5 w-full  flex font-geomini justify-center flex-col gap-[17px]">
            <h6 className=' tracking-[2px] uppercase text-[#988645]'>Artisanal Heritage</h6>
            <div className="heding font-[Playfair_Display] md:leading-[54px] text-[36px] leading-[36px] md:text-[54px]">
                <h1>Welcome to the</h1>
                <h1>LUMiÃ¨re Hearth</h1>
            </div>

            <div className="ted    opacity-70  grid gap-[20px]">
              <p className='text-justify  tracking-[1px]'>At LUMiÃ¨re, we believe the best things in life are given time to rise. Our master bakers utilize 48-hour fermentation cycles and heritage grains sourced from local organic farmers to create bread that isn't just sustenanceâ€”it's a sensory experience.</p>
            <p className=' text-justify  tracking-[1px]'>Inspired by the golden light of the early morning sun, every pastry and loaf is a testament to the quiet luxury of slow living.</p>
            </div>

            <div className="h22 tracking-[1px]  flex items-center uppercase text-[#281310]  gap-[10px] border-[#281310] border-b w-fit p-2">
                <p>Discover Our Process</p> <FontAwesomeIcon icon={faArrowRight} />

            </div>
         </div>
       </div>
      
    </div>
  )
}

export default Hero2

