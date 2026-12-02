import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faClock, faUtensils, faBars } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

const Nav = ({ navOpen, toggleNav, closeNav }) => {
  return (
    <div>
      <div className="header bg-[#FFF7F5]/70 flex justify-between border-b border-[#E5D9D1] fixed w-full backdrop-blur-[15px] z-1000 items-center text-[#271310] py-[16px] px-[16px] md:px-[64px] ">
        <div className="logo font-[Playfair_Display] text-[clamp(16px,5vw+5px,26px)] tracking-[0px]">LUMière BAKEHOUSE</div>

        <ul className='gap-[16px] md:gap-[32px] text-[12px] hidden font-geomini md:flex tracking-[2px] uppercase'>
          <li>
            <Link className="p-1 hover:border-b active:border-b active:text-[#3E2723]" to="/">home</Link>
          </li>
          <li>
            <Link className="hover:border-b p-1" to="/menu">Menu</Link>
          </li>
          <li>
            <Link className="p-1 hover:border-b" to="/our-story">our story</Link>
          </li>
           <li>
            <Link className=" p-1 hover:border-b" to="/gall">gallery</Link>
          </li>
           <li>
            <Link className=" p-1 hover:border-b" to="/contact">contact</Link>
          </li>
        </ul>

        <div className="btnm uppercase px-4 py-1 md:py-2 md:px-7 hidden md:flex text-white hover:scale-102 active:scale-99  bg-[#3E2723] transition-[300ms] ">
          <button className='uppercase font-geomini tracking-[2px]'> order now</button>
        </div>

        <div className="icons relative flex md:hidden text-[26px] cursor-pointer" onClick={toggleNav}>
          <FontAwesomeIcon icon={faBars} />
        </div>
        <div className={`djd absolute right-0 top-0 flex  bg-[#fff7f5]/70 py-10 px-5 transition-all duration-300 ${navOpen ? 'flex' : 'hidden'}`}>
          <ul className='gap-[46px] md:gap-[32px] text-[18px]  font-geomini flex flex-col  tracking-[2px] uppercase'>
          <li>
            <Link onClick={closeNav} className="p-1 hover:border-b active:border-b active:text-[#3E2723]" to="/">home</Link>
          </li>
          <li>
            <Link onClick={closeNav} className="hover:border-b p-1" to="/menu">Menu</Link>
          </li>
          <li>
            <Link onClick={closeNav} className="p-1 hover:border-b" to="/our-story">our story</Link>
          </li>
           <li>
            <Link onClick={closeNav} className=" p-1 hover:border-b" to="/gall">gallery</Link>
          </li>
           <li>
            <Link onClick={closeNav} className=" p-1 hover:border-b" to="/contact">contact</Link>
          </li>
        </ul>
        </div>
      </div>
    </div>
  )
}

export default Nav
