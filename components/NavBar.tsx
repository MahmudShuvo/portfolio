import {Bars3Icon } from '@heroicons/react/16/solid';
import React from 'react';


interface props{
    openNav:()=>void;

    
  }

const NavBar = ({openNav}:props) => {
  return (
    <div className='fixed z-[10000] w-[100%] top-0 h-[12vh] bg-[#141c27] shadow-md'>
        <div className='flex items-center justify-between w-[80%] mx-auto h-[100%]'>
            <h1 className='hidden md:block flex-[0.6] cursor-pointer text-[25px] text-white font-bold'>
                MAHMUDUL
                <span className='text-yellow-300'>HASSAN</span>
            </h1>
            <div className='hidden md:block nav-link'>HOME</div>
            <div className='hidden md:block nav-link'>ABOUT ME</div>
            <div className='hidden md:block nav-link'>PROJECTS</div>
            <div className='hidden md:block nav-link'>PAPERS</div>
            <div className='hidden md:block nav-link'>CONTACT ME</div>
          
          
            <div onClick={openNav}>
              <Bars3Icon className='w-[2rem] h-[2rem] md:hidden cursor-pointer text-yellow-300'/>
            </div>
        </div>
        
    </div>
  )
}

export default NavBar