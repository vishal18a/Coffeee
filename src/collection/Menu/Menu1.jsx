import React from 'react'

const Menu1 = () => {
  return (
    <div className='h-full bg-[#FFF8F6] flex flex-col text-[#3E2723] justify-center gap-5 md:items-center w-full pt-[96px] px-[26px] '>
      <h6 className='uppercase tracking-[2px] border-b w-fit p-1 text-[#735C28]'>Seasonal Offerings</h6>
      <h1 className='font-playfair text-[45px] leading-[46px] font-bold'>The Daily Curations</h1>
      <p className='pb-[96px] md:text-center text-justify md:w-[50%] opacity-80'><i>Every creation at Lumière is a testament to the slow art of baking. We source organic, heirloom grains and follow fermentation cycles that honor the seasons.</i></p>


      <div className="aber flex w-full items-center justify-between border-b gap-[16px] border-[#E5D9D1] py-[14px] px-[16px]">
          <h1 className='md:text-[36px] leading-[22px] text-[22px] font-playfair font-bold'>Artisanal Breads</h1>
          <p className='font-geomini opacity-70'><span className='md:flex hidden font-geomini '>Available Fresh from </span >7:00 AM</p>
      </div>
      <div className="imgtt grid md:grid-cols-2 grid-cols-1  py-[48px] gap-[44px]">
        <div className="iimg relative h-[500px] md:w-full rounded-md overflow-hidden">
          <img loading="lazy" src="https://i.pinimg.com/736x/40/4b/b7/404bb7b573230bd8105d4dd52aa5b21c.jpg" alt=""  className='object-fit w-full h-full hover:scale-105 duration-500 ' />
          <div className="hers absolute bottom-0 p-10 text-white">
            <h1 className='font-playfair text-[36px] font-bold'>Heritage Sourdough</h1>
            <p className='opacity-70 '>Our signature 48-hour fermented loaf made with wild yeast and stone-milled wheat. Crusty, airy, and deeply complex.</p>
          </div>
        </div>

        <div className="olive grid grid-cols-1 gap-[44px]">
          <div className="par1 bg-[#FDFCF0] rounded-md text-[#271310] px-15 shadow-lg py-10 flex gap-[14px] justify-center flex-col">
            <h6 className='text-[25px] font-playfair flex justify-between font-bold'>Olive & Rosemary Focaccia <p className='text-[px]'>$12</p></h6>
            <p className='opacity-70'>Drenched in cold-pressed Kalamata oil and topped with hand-picked herbs.</p>
          </div>

            <div className="par1 bg-[#FDFCF0] rounded-md text-[#271310] px-15 shadow-lg  py-10 flex justify-center gap-[14px] flex-col">
            <h6 className='text-[25px] font-playfair flex justify-between font-bold'>Honey Rye Batard<p className='text-[px]'>$14</p></h6>
            <p className='opacity-70'>Dark, earthy rye balanced with the sweetness of local wildflower honey.</p>
          </div>
        </div>
      </div>
    </div>
  )
} 

export default Menu1

