import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faClock, faUtensils } from '@fortawesome/free-solid-svg-icons'
const Conn1 = () => {
  return (
    <div>
        <div className="holder bg-[#fff] grid md:grid-cols-2  justify-center items-center py-[96px]  md:px-[64px] gap-[64px]">


            <div className="part1 bg-[#FFF1ED] text-[#271310] border-[#FEF0EC] flex flex-col gap-[22px] border p-10 md:p-15 rounded-md">

              <div className="hw6 font-geomini">
                  <FontAwesomeIcon icon='fa-Location'/>
                  <h6 className=' uppercase text-[#7C5C00] tracking-[2px]'>The Bakehouse</h6>
              </div>
              <div className="headin font-playfair font-bold text-[32px]  ">
                <h1>123 Pastry Lane</h1>
                <h1>Boutique District, City 10240</h1>
              </div>
              <div className="hw6 font-geomini"> 
                 <FontAwesomeIcon icon='fa-Location'/>
                 <h6 className=' uppercase text-[#7C5C00] tracking-[2px]'>Hours of Operation</h6>

              </div>

              <div className="holdder font-geomini flex flex-col gap-[12px]">
                <div className="week flex flex-col md:flex-row justify-between border-b border-[#F4E6E2] p-1">
                    <div className="day">Mon — Fri</div>
                    <p>7:00am — 4:00pm</p>
                </div>

                 <div className="week flex flex-col md:flex-row  justify-between border-b border-[#F4E6E2] p-1">
                    <div className="day">Saturday</div>
                    <p>8:00am — 5:00pm</p>
                </div>

                 <div className="week flex flex-col md:flex-row  justify-between border-b border-[#F4E6E2] p-1">
                    <div className="day">Sunday</div>
                    <p>8:00am — 2:00pm</p>
                </div>
              </div>

              <div className="ge5 ">
                <FontAwesomeIcon icon='fa-Location'/>
                <p className=' uppercase text-[#7C5C00] tracking-[2px]'>Get in Touch</p>
              </div>

              <div className="eka font-geomini">
                <p>hello@lumierebakehouse.com</p>
                <div className="num">+1 (555) 123-4567</div>
              </div>

            </div>

            <div className="part2 bg-[#F2DED9] md:p-16  p-10 flex flex-col rounded-md gap-[32px]">
                <h1 className='text-[32px] font-bold font-playfair'>Special Orders</h1>
                <p className='opacity-65 text-[18px] leading-[20px] '><i>From bespoke wedding cakes to curated pastry boxes, let us craft something unique for your next event.</i></p>


                <div className="input1 font-geomini grid md:grid-cols-2 uppercase gap-[32px]">
                    <div className="iin ">
                        <h6 className='py-[6px] text-[#735c00] tracking-[1px]'>Full Name</h6>
                        <input type="text" className='w-full rounded-md border-b border-[#7F788D] bg-[#FFF1ED] p-3' placeholder='Elias Throne' />
                    </div>

                    <div className="iin">
                        <h6 className='py-[6px] text-[#735c00] tracking-[1px]'>Email Address</h6>
                        <input type="text" className='w-full rounded-md border-b border-[#7F788D] bg-[#FFF1ED] p-3' placeholder='elias@example.com' />
                    </div>

                </div>

                 <div className="input1 font-geomini uppercase  grid md:grid-cols-2 gap-[32px]">
                    <div className="iin">
                        <h6 className='py-[6px] text-[#735c00] tracking-[1px]'>Order Type</h6>
                        <input type="text" className='w-full rounded-md border-b border-[#7F788D] bg-[#FFF1ED] p-3' placeholder='' />
                    </div>

                    <div className="iin text-[">
                        <h6 className='py-[6px] text-[#735c00] tracking-[1px]'>Desired Date</h6>
                        <input type="text" className='w-full rounded-md border-b border-[#7F788D] bg-[#FFF1ED] p-3' placeholder='dd-mm-yy' />
                    </div>

                </div>
                <div className="cis font-geomini flex flex-col  uppercase tracking-[1px] gap-[12px]">
                        <h6 className='text-[#735C00]'>Vision & Requirements</h6>
                        <input type="text" className='w-full rounded-md h-[100px] border-b border-[#84766C] bg-[#FFF1ED] p-3' placeholder='Tell us about your occasion and any dietary preferences...' />
                    </div>

                    <button className='font-geomini uppercase hover:scale-100    active:scale-99 tracking-[2px] bg-[#271411] text-[#FFF1ED] py-5  '>Submit inquiry</button> 

            </div>

        </div>
      
    </div>
  )
}

export default Conn1
