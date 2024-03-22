import React from 'react'
import Image from 'next/image'

const Projects = () => {
  return (
    <div className='bg-[#02050a] pt-[4rem] md:pt-[8rem] pb-[1rem]'>
        <h1 className='heading'>Projects<span className='text-yellow-400'> & Papers</span></h1>
        <div className='w-[80%] pt-[2rem] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2rem]'>
            <a href='https://github.com/MahmudShuvo/Rock-Paper-Scissors-Game-' data-aos="fade-up" data-aos-delay="0">
                <div className='mt-4 transform cursor-pointer hover:-translate-y-6 transition-all duration-200 relative w-[100%] h-[200px] md:h[300px]'>
                    <Image src="/images/rock.jpg" alt="portfolio" layout="fill" object-contain />    
                </div>
                <div>
                    <p className='text-white mt-3 mb-18 text-[14px] flex items-center justify-center text-bold'>Rock Paper Scissor game using<span className='text-yellow-400 ml-1'>JavaScript</span></p>
                </div>
            </a>
            <a href="https://github.com/MahmudShuvo/Amazon-Landing-Page" data-aos="fade-up" data-aos-delay="600">
                <div className='mt-4 transform cursor-pointer hover:-translate-y-6 transition-all duration-200 relative w-[100%] h-[200px] md:h[300px]'>
                    <Image src="/images/land.jpg" alt="portfolio" layout="fill" object-contain />    
                </div>
                <div>
                    <p className='text-white mt-3 mb-18 text-[14px] flex items-center justify-center text-bold'>Amazon Landing Page using<span className='text-yellow-400 ml-1'>CSS</span></p>
                </div>
            </a>
            <a href='https://github.com/MahmudShuvo/React-JS-Practice' data-aos="fade-up" data-aos-delay="900">
                <div className='mt-4 transform cursor-pointer hover:-translate-y-6 transition-all duration-200 relative w-[100%] h-[200px] md:h[300px]'>
                    <Image src="/images/reactjs.jpg" alt="portfolio" layout="fill" object-contain />    
                </div>
                <div>
                    <p className='text-white mt-3 mb-18 text-[14px] flex items-center justify-center text-bold'>Practice of<span className='text-yellow-400 ml-1'>React JS</span></p>
                </div>
            </a>
            <a href='https://ieeexplore.ieee.org/document/10441058?fbclid=IwAR3F8WrlspwUew_XZQIhGBpj4VvkmFCyxU580FLRZ8Hmy5Ms0zKUeZftV58' data-aos="fade-up" data-aos-delay="1200">
                <div className='mt-4 transform cursor-pointer hover:-translate-y-6 transition-all duration-200 relative w-[100%] h-[200px] md:h[300px]'>
                    <Image src="/images/Imagecaption.png" alt="portfolio" layout="fill" object-contain />    
                </div>
                <div>
                    <p className='text-white mt-3 mb-18 text-[14px] ml-5 text-bold'>Automated Image Caption Generation using<span className='text-yellow-400 ml-1'>Deep Learning</span></p>
                </div>
            </a>
            <a href='https://www.youtube.com/watch?v=nAcQv7nW7o4' data-aos="fade-up" data-aos-delay="1500">
                <div className='mt-4 transform cursor-pointer hover:-translate-y-6 transition-all duration-200 relative w-[100%] h-[200px] md:h[300px]'>
                    <Image src="/images/climate.png" alt="portfolio" layout="fill" object-contain />    
                </div>
                <div>
                    <p className='text-white mt-3 mb-18 text-[14px] text-bold ml-10'>Climate Prediction and Simulation using<span className='text-yellow-400 ml-1'>Distributed Learning</span></p>
                </div>
            </a>
            <a href='https://github.com/MahmudShuvo/Autism-Detection-using-Deep-Learning' data-aos="fade-up" data-aos-delay="1800">
                <div className='mt-4 transform cursor-pointer hover:-translate-y-6 transition-all duration-200 relative w-[100%] h-[200px] md:h[300px]'>
                    <Image src="/images/thesis.png" alt="portfolio" layout="fill" object-contain />   
                </div>
                <div>
                    <p className='text-white mt-3 mb-18 text-[14px] flex items-center justify-center text-bold'>Autism Detection using<span className='text-yellow-400 ml-1'>Machine Learning</span></p>
                </div>
            </a>

        </div>
    </div>
  )
}

export default Projects