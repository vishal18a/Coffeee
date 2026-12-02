import React from 'react'

const Menu3 = () => {
  return (
    <div  className='h-full bg-[#FFF8F6] flex flex-col text-[#1F0F0D] justify-center items-center w-full py-[56px] px-[26px] '>
           
      <div className="aber flex w-full items-center justify-between border-b gap-[16px] border-[#E5D9D1] py-[14px] px-[16px]">
          <h1 className='md:text-[36px] leading-[22px] text-[22px] font-playfair font-bold'>Artisanal Breads</h1>
          <p className='font-geomini opacity-70'><span className='md:flex hidden font-geomini '>Available Fresh from </span >7:00 AM</p>
      </div>

      <div className="holding grid  md:grid-cols-3 py-[96px] gap-[64px] md:px-[32px]">
         <div className="imh text-[#281411]  flex flex-col gap-[16px] bg-[#FFF7F5]">
                <div className="img  overflow-hidden h-[500px] ">
                    <img loading="lazy" src="https://i.pinimg.com/736x/94/e4/1d/94e41d98a21f5561e8a71d4e864ecd70.jpg" className=' h-full w-full scale-99 object-cover hover:scale-105 duration-500 ease-in-out' alt="" />
                </div>
            
                <div className="head flex relative justify-between  font-[Playfair_Display] text-[22px] md:text-[26px] items-center">
                    <h1 className=' md:leading-[24px]'>Wild Blueberry Lattice</h1>
                    <div className="price absolute top-0 right-0 text-[22px]  text-[#867020]">$38</div>
                    
                </div>
                <p className='opacity-70 text-[16px]'><i>A shortcrust pastry filled with hand-picked forest blueberries and hint of lemon zest.</i></p>

                <div className="po font-geomini  uppercase border-b tracking-[1px] w-fit px-1">pre-order</div>
        </div>

          <div className="imh  text-[#281411] flex flex-col gap-[16px] bg-[#FFF7F5]">
                <div className="img  overflow-hidden h-[500px] ">
                    <img loading="lazy" src="https://i.pinimg.com/736x/ef/c2/ef/efc2eff5a4dff14cb68928be7b16e069.jpg" className=' h-full w-full scale-99 object-cover hover:scale-105 duration-500 ease-in-out' alt="" />
                </div>
            
                <div className="head flex relative justify-between  font-[Playfair_Display]  text-[22px] md:text-[26px] items-center">
                    <h1 className=' leading-[24px]'>Wild Blueberry Lattice</h1>
                    <div className="price absolute top-0 right-0 text-[22px] text-[#867020]">$38</div>
                    
                </div>
                <p className='opacity-70 text-[16px]'><i>A shortcrust pastry filled with hand-picked forest blueberries and hint of lemon zest.</i></p>

                <div className="po uppercase font-geomini border-b tracking-[1px] w-fit px-1">pre-order</div>
        </div>

         <div className="imh text-[#281411]  flex flex-col gap-[16px] bg-[#FFF7F5]">
                <div className="img  overflow-hidden h-[500px] ">
                    <img loading="lazy" src="https://i.pinimg.com/736x/66/67/f4/6667f4b214de10b7264a190a276488f4.jpg" className=' h-full w-full scale-99 object-cover hover:scale-105 duration-500 ease-in-out' alt="" />
                </div>
            
                <div className="head flex relative justify-between  font-[Playfair_Display] text-[22px] md:text-[26px] items-center">
                    <h1 className=' leading-[24px]'>Wild Blueberry Lattice</h1>
                    <div className="price absolute top-0 right-0 text-[22px] text-[#867020]">$38</div>
                    
                </div>
                <p className='opacity-70 text-[16px]'><i>A shortcrust pastry filled with hand-picked forest blueberries and hint of lemon zest.</i></p>

                <div className="po uppercase border-b font-geomini tracking-[1px] w-fit px-1">pre-order</div>
        </div>
      </div>
      
    </div>
  )
}

export default Menu3

