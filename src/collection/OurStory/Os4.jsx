import React from 'react'

const Os4 = () => {
  return (
    <div className='h-full bg-[#FFF8F6] flex flex-col text-[#1F0F0D] justify-center items-center w-full py-[96px] px-[26px] '>
      <div className="heading text-center flex flex-col  w-[80%] items-center gap-[16px] justify-center">
        <h6 className='uppercase tracking-[2px] text-[#735C20]'>Visit Us</h6>
        <h1 className='font-playfair leading-[36px] text-[36px] font-bold'>Taste the tradition in every slice.</h1>
        <p className=' md:w-[50%] opacity-75'>Our doors open at dawn. Whether you're seeking a simple sourdough or a delicate pain au chocolat, we welcome you to join our story.</p>
      </div>

      <div className="bbn flex flex-col md:flex-row justify-center items-center uppercase tracking-[2px] text-white mt-[32px]  gap-[32px] ">
        <button className='py-3  px-10 bg-[#271310] uppercase hover:scale-100 active:scale-99'>View Today's Bake</button>
        <button className='py-3  px-10 text-[#271310] border-1 hover:scale-100 active:scale-99 border-[#271310] uppercase '>Find Our Location</button>
      </div>
    </div>
  )
}

export default Os4
