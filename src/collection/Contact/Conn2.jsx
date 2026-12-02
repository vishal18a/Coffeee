import React from 'react'

const Conn2 = () => {
  return (
    <div className=' bg-[#FEEAE4] text-[#77691E] hidden py-[64px] text-center md:flex flex-col justify-center items-center font-geomini '>
        <h6 className='tracking-[2px] text-[22px] uppercase py-[32px]'>Witness the craft</h6>

      <div className="holdig grid md:grid-cols-1 lg:grid-cols-4 gap-[32px] ">
        <div className="img overflow-hidden w-[300px] h-[300px] ">
            <img loading="lazy" src="https://i.pinimg.com/736x/d5/7a/bc/d57abc5ee16ab3ea2ed15d970a827ca6.jpg" className='h-[400px] hover:scale-103 active:scale-99 duration-300 w-[400px] object-cover' alt="" />
        </div>

        <div className="img  overflow-hidden w-[300px] h-[300px]   ">
            <img loading="lazy" src="https://i.pinimg.com/1200x/84/bc/d5/84bcd5aef5b03015fce3dc0d05a35bed.jpg" className='h-[400px] hover:scale-103 active:scale-99 duration-300 w-[400px] object-cover'  alt="" />
        </div>
        <div className="img hidden md:flex  overflow-hidden w-[300px] h-[300px] ">
            <img loading="lazy" src="https://i.pinimg.com/1200x/4c/1e/22/4c1e22ed5bb01cec438eda91f29f7646.jpg" className='h-[400px] hover:scale-103 active:scale-99 duration-300 w-[400px] object-cover'  alt="" />
        </div>
        <div className="img hidden md:flex   overflow-hidden w-[300px] h-[300px] ">
            <img loading="lazy" src="https://i.pinimg.com/1200x/df/ff/cc/dfffcc8a41883e114a366b47ef78ada7.jpg" className='h-[400px] hover:scale-103 active:scale-99 duration-300 w-[400px] object-cover'  alt="" />
        </div>  
      </div>
    </div>
  )
}

export default Conn2

