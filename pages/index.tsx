import About from '@/components/About';
import Hero from '@/components/Hero';
import MobileNav from '@/components/MobileNav';
import MyInterests from '@/components/MyInterests';
import NavBar from '@/components/NavBar'
import Projects from '@/components/Projects';
import Recomandation from '@/components/Recomandation';
import Skills from '@/components/Skills';

import React, { useState} from 'react'




const HomePage = () => {
  const [nav, setNav]=useState(false);
  const openNav=()=>setNav(true);
  const closeNav=()=>setNav(false);

  return (
    <div className='overflow-x-hidden'>
      <div>
        {/* navbar */}
        <MobileNav nav={nav} closeNav={closeNav}/>
        

        <NavBar openNav={openNav}/>
        {/* Hero section */}
        <Hero/>
        {/* About section */}
        <div className='relative z-[50]'>
          <About/>
          {/* My interests */}
          <MyInterests/>
          {/* Education and Skills */}
          <Skills/>
          {/* Project */}
          <Projects/>
          {/* Recommandations */}
          <Recomandation/>
        
          
        </div>
      </div>
    </div>
  )
}

export default HomePage