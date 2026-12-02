import React from 'react'

const Os1 = () => {
  return (
    <div>
      <div className="ttig px-[32px] md:px-[64px]   grid md:grid-cols-2 items-center  gap-[64px] py-[96px]">
        <div className="texxt flex flex-col gap-[22px]">
           <div className="heading">
             <h1 className='text-[32px] font-playfair font-bold '>The Heart of LumiÃ¨re</h1>
             <div className="linne w-[100px] h-1 border-b border-[#735C00]"></div>
           </div>
           <p className='opacity-70'>We believe that a loaf of bread is more than just sustenance; it is a testament to patience. At LumiÃ¨re Bakehouse, we honor the traditional methods passed down through generations of master bakers. Our starters are nurtured daily, our grains are stone-milled to preserve their soul, and our dough rests until it finds its perfect rhythm.</p>
            <div className="thd ">
                <p className='opacity-70'>"The secret isn't in the oven, but in the hands that shape the dough and the time we allow it to breathe."</p>
            </div>
        </div>

        <div className="imghold flex flex-cols-2 relative gap-[32px]" >
            <div className="imgyt flex flex-col  gap-[32px]">

                <div className="iimg overflow-hidden md:h-[300px] md:w-[250px] ">
                    <img loading="lazy" src="https://i.pinimg.com/1200x/53/96/69/5396693031c89c69fe4e54806eba6ad8.jpg" alt="" />
                </div>

                 <div className="iimg overflow-hidden  md:h-[250px]  md:w-[250px]">
                    <img loading="lazy" src="https://i.pinimg.com/1200x/05/26/a1/0526a1e3c2f85f6da38a0e4a8fd1440a.jpg" alt="" />
                </div>


            </div>

             <div className="imgyt  flex-col-reverse md:flex hidden top-10 gap-[32px]">

                <div className="iimg overflow-hidden h-[300px] w-[250px] ">
                    <img loading="lazy" src="https://i.pinimg.com/1200x/08/cd/f8/08cdf8320d5d82924f105fa4390e35b9.jpg" alt="" />
                </div>

                 <div className="iimg overflow-hidden h-[250px] w-[250px]">
                    <img loading="lazy" src="https://i.pinimg.com/736x/83/a4/50/83a450818a3b23d901e17f8204e85cda.jpg " alt="" />
                </div>


            </div>
        </div>
      </div>
    </div>
  )
}

export default Os1

