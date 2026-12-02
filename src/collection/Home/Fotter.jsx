import React from 'react'

const Fotter = () => {
  return (
    <div className='bg-[#FFF8F6] text-[#2A1A1C] w-full font-geomini py-[32px] border-t border-[#E5D9D1] items-center justify-center px-[32px] md:px-[64px] grid grid-cols-1 md:grid-cols-3 gap-[32px] md:gap-[64px]'>
        <div className="Line1 tracking-[1px]">
            <h1 className='font-playfair text-[32px] my-[12px] font-bold '>LUMière</h1>
            <h6>© 2024 Lumière Bakehouse.</h6>
            <h6>Crafted with slow precision.</h6>
        </div>

        <div className="line2 tracking-[1px]">
            <h1 className='uppercase text-[20px] my-[8px] '>Visit Us</h1>
            <h6>Hours: 7am - 4pm</h6>
            <h6>Location: 123 Pastry Lane</h6>
           
        </div>
        
        <div className="line3 flex flex-col tracking-[1px]">
            <h1 className='uppercase text-[20px] my-[8px]'>Connect</h1>
            <h6 className='border-b border-dashed  w-fit '>Privacy Policy</h6>
            <h6 className='border-b border-dashed  w-fit '>Instagram</h6>
        </div>
      
    </div>
  )
}

export default Fotter
