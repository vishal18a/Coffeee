import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faUtensils } from '@fortawesome/free-solid-svg-icons'

const Menu4 = () => {
  return (
     <div className='md:px-[64px] bg-[#F5F2E0] w-full '>   
      <div className="grou  w-[100%] p-[36px] md:p-[64px] grid md:grid-cols-2 gap-[64px] items-center ">
        <div className="grot flex flex-col gap-[12px]">
            <h1 className="font-playfair text-[32px] leading-[32px] md:leading-[42px] md:text-[42px] font-bold text-[#271310] tracking-[1px]">Bespoke Celebrations</h1>
            
            <p className='opacity-70'>Looking for a custom cake for your special event? Our head pastry chef works one-on-one with clients to create sensory masterpieces that taste as extraordinary as they look.</p>

              
           
             <button className='flex w-fit items-center mt-[20px]  bg-[#735C00] font-geomini hover:bg-[#402824] md:py-4 py-3 text-[#F5F2E0] gap-[16px] tracking-[1px] px-4 md:px-8 '><p>Get Directions</p><FontAwesomeIcon icon={faLocationDot} /></button> 
        </div>
       <div className="DO flex items-center justify-center">
         <div className="groimg p-2 grid grid-cols-1 md:grid-cols-3 items-center duration-500 gap-[32px] justify-center ">

           <div className="img group w-[180px] relative flex justify-center items-center hover:w-[200px] transition-all duration-300 ease-in-out h-[400px] rounded-full overflow-hidden border-dashed border-2 border-[#735C00]">
            <img loading="lazy" src="https://i.pinimg.com/736x/01/21/d8/0121d8318eec32180d3a2b5d371dba72.jpg" className='object-cover transition-transform duration-500 ease-in-out scale-100 hover:scale-105 h-full w-full' alt="" />
            <div className="logo absolute inset-0 flex justify-center items-center text-white text-[32px] opacity-0 group-hover:opacity-100 transition-all duration-100 ease-out pointer-events-none">
              <button className="icon bg-[#FFF8F6]/70 text-[#271310] p-2  backdrop-blur-[5px] rounded-full h-[70px] w-[70px] transition-transform duration-100 ease-out hover:scale-105 active:scale-95 flex justify-center items-center">
                <FontAwesomeIcon icon={faUtensils} />
              </button>

            </div>
           </div>
          <div className="img group w-[180px] relative flex justify-center items-center hover:w-[200px] transition-all duration-300 ease-in-out h-[400px] rounded-full overflow-hidden border-dashed border-2 border-[#735C00]">
            <img loading="lazy" src="https://i.pinimg.com/1200x/2c/5f/ee/2c5feee4833822519aad78777e8b2617.jpg" className='object-cover transition-transform duration-500 ease-in-out scale-100 hover:scale-105 h-full w-full' alt="" />
            <div className="logo absolute inset-0 flex justify-center items-center text-white text-[32px] opacity-0 group-hover:opacity-100 transition-all duration-100 ease-out pointer-events-none">
              <button className="icon bg-[#FFF8F6]/70 text-[#271310] p-2 backdrop-blur-[5px]   rounded-full h-[70px] w-[70px] transition-transform duration-100 ease-out hover:scale-105 active:scale-95 flex justify-center items-center">
                <FontAwesomeIcon icon={faUtensils} />
              </button>

            </div>
           </div>
 
         <div className="img group w-[180px] relative flex justify-center items-center hover:w-[200px] transition-all duration-300 ease-in-out h-[400px] rounded-full overflow-hidden border-dashed border-2 border-[#735C00]">
            <img loading="lazy" src="https://i.pinimg.com/736x/7b/9d/a5/7b9da5e9ef52f13bc336f01b49d0ee4f.jpg" className='object-cover transition-transform duration-500 ease-in-out scale-100 hover:scale-105 h-full w-full' alt="" />
            <div className="logo absolute inset-0 flex justify-center items-center text-white text-[32px] opacity-0 group-hover:opacity-100 transition-all duration-100 ease-out pointer-events-none">
              <button className="icon bg-[#FFF8F6]/70 text-[#271310] p-2 backdrop-blur-[5px] rounded-full h-[70px] w-[70px] transition-transform duration-100 ease-out hover:scale-105 active:scale-95 flex justify-center items-center">
                <FontAwesomeIcon icon={faUtensils} />
              </button>

            </div>
           </div>

        </div>
       </div>
      </div>
    </div>
  )
}

export default Menu4

