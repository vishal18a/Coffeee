import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { faUtensils } from '@fortawesome/free-solid-svg-icons'

const Hero4 = () => {
  return (
    <div className=' md:px-[64px] w-full md:py-[94px]'>
      <div className="grou bg-[#3F2824] w-[100%] md:p-[64px] p-[32px] grid  grid-cols-1 md:grid-cols-2 gap-[64px] items-center ">
        <div className="grot flex flex-col gap-[12px]">
            <h6 className="text-[#FCDC86] uppercase tracking-[1px] ">Find Your Sanctuary</h6>
            <h1 className="font-playfair text-[36px] leading-[36px] md:text-[42px] md:leading-[42px] text-white tracking-[1px]">Visit Our Bakehouse</h1>
            
            <div className="holl grid grid-cols-1 gap-[16px] md:gap-[14px] ">

                <div className="card grid grid-cols-2 gap-2 ">
                    <h6 className='text-[#FCDC86] uppercase '>Our Location</h6>
                     <h6 className='text-[#FCDC86] uppercase '>Our Hours Times</h6>
                   
                </div>
                 <div className="te text-white grid grid-cols-2 gap-[16px]">
                        <p>123 Pastry Lane</p>
                         <p>Monday - Friday: 7am - 4pm</p>
                       
                </div>

                <div className="te text-white grid grid-cols-2 gap-[16px]">
                   
                     <p> Bakersfield District</p>
                    <p>Saturday - Sunday: 8am - 3am</p>
                </div>



              
            </div>
             <button className='flex w-fit items-center mt-[20px]  text-white bg-[#735C00] hover:bg-[#A0522D] py-4  gap-[16px] tracking-[1px] px-8 '><p>Get Directions</p><FontAwesomeIcon icon={faLocationDot} /></button> 
        </div>
       <div className="DO flex items-center justify-center">
         <div className="groimg p-2 w-[400px] flex items-center justify-center  bg-[#513C38] ">
            <div className="forl text-center text-white bg-[#654F4B] p-[64px] flex flex-col w-fit border-dashed border-2 items-center justify-center">
                <div className="icon text-[52px] text-[#FFE088]">
                    <FontAwesomeIcon icon={faUtensils} />
                </div>
                <h1 className='tracking-[1px] font-geomini'>Limited seating available daily.</h1>
                <p className='opacity-60 font-geomini'>Join us for a slow coffee and the warmth of the oven.</p>
            </div>
        </div>
       </div>
      </div>
    </div>
  )
}
 
export default Hero4
