import React from 'react'


const Menu2 = () => {
  return (
    <div  className='h-full bg-[#FFF8F6] flex flex-col text-[#3E2723] justify-center items-center w-full py-[36px] px-[26px] '>
       <div className="aber flex w-full items-center justify-between border-b gap-[16px] border-[#E5D9D1] py-[14px] px-[16px]">
          <h1 className='md:text-[36px] leading-[22px] text-[22px] font-playfair font-bold'>Artisanal Breads</h1>
          <p className='font-geomini opacity-70'><span className='md:flex hidden font-geomini '>Available Fresh from </span >7:00 AM</p>
      </div>

      <div className="cbtli grid md:grid-cols-2  items-end gap-[96px] md:px-[42px] py-[48px] w-full">

            <div className="hold  flex flex-col gap-[44px] ">
                <div className="cbt flex flex-col gap-[12px]">
                    <div className="head flex items-center ">
                        <h6 className=' text-[22px] w-full font-playfair  '>Classic Butter Croissant</h6>
                        <div className="bar w-full border-b border-[#F2EAE7]   h-3"></div>
                        <div className="priv">$6</div>
                    </div>
                    <i className='opacity-70'>256 layers of premium French butter. Airy, golden, and shatteringly crisp.</i>
                    <div className="recc flex gap-[24px] text-[12px] ">
                            <div className="das bg-[#FEEAE4] tracking-[1px] rounded-md w-fit px-5 py-1 flex  "> <p className='opacity-80'>Daily Fresh</p></div>
                            <div className="das bg-[#FEEAE4] tracking-[1px] rounded-md w-fit px-5 py-1 "><p className='opacity-80'>Organic Flour</p>
                            </div>
                    </div>
                </div>

                <div className="cbt flex flex-col gap-[12px]">
                    <div className="head flex items-center ">
                        <h6 className=' text-[22px] w-full font-playfair  '>Pain au Chocolat</h6>
                        <div className="bar w-full border-b border-[#F2EAE7]   h-3"></div>
                        <div className="priv">$7</div>
                    </div>
                    <i className='opacity-70'>Featuring double batons of 70% dark Valrhona chocolate.</i>
                
                </div>

                <div className="cbt flex flex-col gap-[12px]">
                    <div className="head flex items-center ">
                        <h6 className=' text-[22px] w-full font-playfair  '>Almond Frangipane</h6>
                        <div className="bar w-full border-b border-[#F2EAE7]   h-3"></div>
                        <div className="priv">$8</div>
                    </div>
                    <i className='opacity-70'>Twice-baked w ith house-made almond cream and toasted flaked nuts.</i>
                    
                </div>
            </div>

         <div className="cbtimg  relative  ">
                
            <div className="img  overflow-hidden  z-100">
                <img loading="lazy" src="https://i.pinimg.com/736x/d3/b9/96/d3b996f2c98fe027ffc5813995ca6e80.jpg" alt="" className='object-cover  h-[500px] w-full' />
            <div className="hod">

            </div>
            </div>
            <div className="imff w-full h-full border border-[#F2E8E3]  top-5 z-10 right-5 absolute"></div>
        </div>
      </div>
     
    </div>
  )
}

export default Menu2

