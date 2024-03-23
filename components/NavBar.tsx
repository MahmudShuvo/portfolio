import { Bars3Icon } from '@heroicons/react/16/solid';
import Link from 'next/link'; // Import Link from Next.js
import React from 'react';



interface Props {
  openNav: () => void;
}

const NavBar = ({ openNav }: Props) => {
  return (
    <div className='fixed z-[10000] w-[100%] top-0 h-[12vh] bg-[#141c27] shadow-md'>
      <div className='flex items-center justify-between w-[80%] mx-auto h-[100%]'>
        <Link href='/' className='hidden md:block flex-[0.6] cursor-pointer text-[25px] text-white font-bold'>
          MAHMUDUL
          <span className='text-yellow-300'>HASSAN</span>
        </Link>
        <Link href='/'>
          <div className='hidden md:block nav-link'>HOME</div>
        </Link>
        <Link href='/'>
          <div className='hidden md:block nav-link'>ABOUT ME</div>
        </Link>
        <Link href='/components/Projects.tsx'>
          <div className='hidden md:block nav-link'>PROJECTS</div>
        </Link>
        <Link href='/components/Projects.tsx'>
          <div className='hidden md:block nav-link'>PAPERS</div>
        </Link>
        <Link href='/components/Footer.tsx'>
          <div className='hidden md:block nav-link'>CONTACT ME</div>
        </Link>
        <div onClick={openNav}>
          <Bars3Icon className='w-[2rem] h-[2rem] md:hidden cursor-pointer text-yellow-300' />
        </div>
      </div>
    </div>
  );
};

export default NavBar;
