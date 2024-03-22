import React from 'react'
import Particle from './Particle'
import TextEffect from './TextEffect'
import Image from "next/image"
import { ArrowDownTrayIcon } from '@heroicons/react/16/solid'
import { PlayCircleIcon } from '@heroicons/react/16/solid'
import image_shouvo from "@/public/images/shuvo.jpg"



const Hero = () => {
  const handleClick2 = () => {
    alert('Hi there! Video will be added soon.');
  };
  return (
    <div className="min-h-[88vh] bg-[url('/images/banner.jpg')] bg-cover bg-center mt-[12vh]">
      
      <Particle/>
      <div className='w-[80%] grid-cols-1 mx-auto grid lg:grid-cols-2 gap-[3rem] h-full items-center'>
        <div>
        <h1 className='text-[35px] md:text-[40px] text-white font-bold'>
          Assalamualaikum. I am <span className='text-yellow-400'>Mahmudul Hassan</span>
        </h1>
        <TextEffect/>
        <p data-aos="fade-left"
     data-aos-easing="linear"
     data-aos-duration="1500" data-aos-delay="600" className='mt-[1.2rem] text-[15px] text-[#ffffff92]'>“The more I learn, the more I realize how much I dont know.” <br/>
     ― Albert Einstein
        </p>
        <div className='mt-[2rem] flex-col space-y-6 sm:space-y-0 sm:flex sm:flex-row items-center sm:space-x-6'>
          <a href="./Resume.pdf" download>
            <button className='px-[1.7rem] hover:bg-yellow-400 transition-all duration-200 py-[1rem] text-[18px] font-bold uppercase bg-[#55e6a5] text-black flex items-center space-x-2'>
              <p>Download CV</p>
              <ArrowDownTrayIcon className='w-[1.6rem] h-[1.7rem] text-black'/>
            </button>
          </a>
          <button onClick={handleClick2} className='flex items-center space-x-1'>
            <PlayCircleIcon className='w-[3rem] h-[3rem] hover:text-yellow-400 transition-all duration-200 text-[#55e6a5]'/>
            <p className='text-[20px] font-semibold text-white'>
              Watch The Video
            </p>
          </button>
        </div>
        </div>
        <div data-aos="fade-left" data-aos-delay="300" className='md:w-[500px] h-[300px] w-[300px]  bg-[#55e6a5] relative lg:flex items-center rounded-full md:h-[500px] mb-[4vh] md:mb-none'>
          <Image src={image_shouvo} alt="user" layout="fill" className="object-cover rounded-full"/>
        </div>
        

      </div>
    </div>
  )
}

export default Hero