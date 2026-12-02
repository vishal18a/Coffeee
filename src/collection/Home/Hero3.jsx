import React from 'react'

const Hero3 = () => {
  return (
    <div className='flex flex-col items-center bg-[#FFF1ED] mt-[48px] md:mt-[196px] w-full justify-center'>
       <div className="headin text-center py-[64px]">
                <h6 className='text-[#8F792F] uppercase font-geomini tracking-[2px] '>Daily Selection</h6>
                 <h1 className='text-[36px]  font-[Playfair_Display]'>Fresh from the Oven</h1>
       </div>
        <div className="holding grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-4 px-5 gap-[32px]  md:px-[64px] ">
            
            <div className="imh text-[#281411] p-[26px] shadow-md flex flex-col gap-[16px] bg-[#FFF7F5]">
                <div className="img h-[300px]  overflow-hidden ">
                    <img loading="lazy" src="https://i.pinimg.com/736x/20/16/a1/2016a1c08fa1977181b415efe4b5303b.jpg" className='h-[300px] w-full scale-99 object-center hover:scale-105 duration-500 ease-in-out' alt="" />
                </div>
            
                <div className="head flex relative justify-between  font-[Playfair_Display] text-[26px] items-center">
                    <h1 className=' leading-[24px] w-[90%]'>Honey Glazed Croissant</h1>
                    <div className="price absolute top-0 right-0 text-[22px] text-[#867020]">$5.50</div>
                    
                </div>
                <p className='opacity-70 text-[16px]'><i>128 layers of hand-laminated buttery bliss.</i></p>
            </div>

            <div className="imh text-[#281411] p-[26px] shadow-md flex flex-col gap-[16px] bg-[#FFF7F5]">
                <div className="img h-[300px]  overflow-hidden ">
                    <img loading="lazy" src="https://i.pinimg.com/1200x/9d/0a/83/9d0a837507e6bbaa5839ede9409b0202.jpg" className='h-[300px] w-full scale-99 object-center hover:scale-105 duration-500 ease-in-out' alt="" />
                </div>
            
                <div className="head grid grid-cols-2 relative justify-between  font-[Playfair_Display] text-[24px] gap-[26px] items-center">
                    <h1 className=' leading-[24px] w-[90%]'>Heritage Sourdough</h1>
                    <div className="price absolute top-0 right-0 text-[22px] text-[#867020]">$9.00</div>
                    
                </div>
                <p className='opacity-70 text-[16px]'><i>Wild yeast, stone-ground rye, and sea salt.</i></p>
            </div>

            <div className="imh text-[#281411] p-[26px] shadow-md flex flex-col gap-[16px] bg-[#FFF7F5]">
                <div className="img h-[300px]  overflow-hidden ">
                    <img loading="lazy" src="https://i.pinimg.com/736x/1a/3e/31/1a3e31e961608fc2f4be301b5d925064.jpg" className='h-[300px] w-full scale-99 object-center hover:scale-105 duration-500 ease-in-out' alt="" />
                </div>
            
                <div className="head flex relative justify-between  font-[Playfair_Display] text-[24px] gap-[26px] items-center">
                    <h1 className=' leading-[24px] w-[80%]'>Cardamom Buns</h1>
                    <div className="price absolute top-0 right-0 text-[22px] text-[#867020]">$4.75</div>
                    
                </div>
                <p className='opacity-70 text-[16px]'><i>Sweet, spiced, and knotted with heritage tradition.</i></p>
            </div>

             <div className="imh text-[#281411] p-[26px] shadow-md flex flex-col gap-[16px] bg-[#FFF7F5]">
                <div className="img h-[300px]  overflow-hidden ">
                    <img loading="lazy" src="https://i.pinimg.com/736x/c6/af/cd/c6afcd02e1cd6be49543a90a91b14175.jpg" className='h-[300px] w-full scale-99 object-center hover:scale-105 duration-500 ease-in-out' alt="" />
                </div>
            
                <div className="head flex relative justify-between  font-[Playfair_Display] text-[24px] gap-[26px] items-center">
                    <h1 className=' leading-[24px] w-[80%]'>Seasonal Fruit Tart</h1>
                    
                    <div className="price absolute top-0 right-0 text-[22px] text-[#867020]">$7.25</div>
                    
                </div>
                <p className='opacity-70 text-[16px]'><i>The freshest pickings atop velvet custard. </i></p>
            </div>
        </div>
        <button className='bg-transparent hover:bg-[#3E2723] text-[#3E2723] my-[64px]  hover:text-[#FFF1ED] py-[16px] px-[32px] border transition-colors duration-300 uppercase tracking-[2px]'>View All Menu</button>
      
    </div>
  )
}

export default Hero3

