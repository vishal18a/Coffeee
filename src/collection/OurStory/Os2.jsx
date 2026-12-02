import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClover, faUtensils, faStore, faClock } from '@fortawesome/free-solid-svg-icons'
const Os2 = () => {
  return (
    <div className='bg-[#FFF1ED]  px-[32px] py-[64px] text-[#271310]'>
        <div className="hedin text-left md:text-center flex flex-col items-center  mb-[64px]">
            <h1 className="text-4xl  font-bold mb-4 font-playfair">Our Commitment to Quality</h1>
            <p className=' md:w-[40%] opacity-75'>From the selection of organic heritage grains to the 72-hour fermentation process, every step is a promise of excellence.</p>
        </div>

        <div className="holding grid md:grid-cols-2 gap-[34px] justify-center items-center md:px-[64px]">
            <div className="h2 bg-[#FFF8F6] px-[26px] py-[36px] ">
                <FontAwesomeIcon icon={faClover} className='text-[24px]' />

                <h1 className="text-[34px] font-bold mb-2 font-playfair">Heritage Grains</h1>
                <p className='opacity-75'>We source exclusively from local regenerative farms that prioritize the soil as much as the harvest. Our grains are non-GMO and stone-milled on-site to ensure every nutrient remains intact.    </p>
                <div className="img mt-[24px] relative overflow-hidden ">
                    <img loading="lazy" src="https://i.pinimg.com/736x/d4/a5/cf/d4a5cf03705751dacc0f176359b1b07b.jpg" className='scale-99 duration-300 h-[305px] w-full hover:scale-102' alt="" />
                    <div className="img h-full w-full absolute top-0 left-0 backdrop-blur-[5px]">

                    </div>
                </div>
            </div>

            <div className="h3  flex flex-col gap-[34px] ">
                <div className="hold1 grid md:grid-cols-2 gap-[34px]">
                    
                <div className="ii1 bg-[#FFF8F6] p-[26px] grid gap-[16px]">
                    <FontAwesomeIcon icon={faClock} />

                      <h1 className="text-[24px] font-bold mb-2 font-playfair">Slow Fermentation</h1>
                      <p className='opacity-75'>72 hours of natural rising develops a depth of flavor and texture that shortcuts can never replicate.</p>
                </div>

                <div className="ii3 text-[#FFF8F6] flex flex-col items-center justify-center bg-[#271310] p-[26px] ">
                  <h1 className="text-[34px] font-bold  font-playfair">100%</h1>
                    <p className='opacity-75'>Organic Ingredients  </p>
                </div>

                </div>
                <div className="hold2 bg-[#FFF8F6] p-[26px] grid md:grid-cols-2 items-center justify-between gap-[16px]">
                 <div className="text">
                     <FontAwesomeIcon icon={faStore} className='text-[24px]' /> 

                    <h1 className="text-[34px] font-bold mb-2 font-playfair">The Stone Oven</h1>
                    <p className='opacity-75'>Our custom-built hearth oven provides the intense, radiant heat necessary for that signature LumiÃ¨re crust.</p>
                 </div>    
                    <div className="lgp overflow-hidden  md:flex hidden  md:h-[200px] ">
                        <img loading="lazy" src="https://i.pinimg.com/1200x/e8/88/54/e88854d381ba94aca8d84ea0202eadaf.jpg  " className='scale-99 duration-300 h-full w-full hover:scale-102' alt="" />
                    </div>      
                 </div>
            </div>
        </div>
     </div>
       
      
   
  )
}

export default Os2

