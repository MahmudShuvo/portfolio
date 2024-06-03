import { DevicePhoneMobileIcon, EnvelopeIcon, MapIcon } from '@heroicons/react/16/solid'
import React from 'react'
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'



const Footer = () => {
  return (
    <div className='pt-[8rem] pb-[4rem] bg-[#02050a]'>
        <div className='grid border-gray-400 grid-cols-1 lg:grid-cols-3 md:grid-cols-2 w-[80%] mx-auto gap-[3rem] '>
            <div className='flex items-center space-x-6'>
                <div className='md:w-[6.5rem] md:h-[6rem] w-[5rem] h-[4.5rem] flex items-center justify-center rounded-full bg-[#55e6a5] '>
                    <MapIcon className='md:w-[4rem] md:h-[4rem] w-[3.5rem] h-[3.5rem] text-black'/>

                </div>
                <div>
                    <h1 className='text-[25px] mb-[0.2rem] font-semibold text-white'>Address</h1>
                    <p className='text-[17px] w-[90%] text-white opacity-60'>House 61, DIT Project, <br/>Middle Badda,<br/> Dhaka</p>
                </div>
        
            </div>
            <div className='flex items-center space-x-6'>
                <div className='md:w-[6.5rem] md:h-[6rem] w-[5rem] h-[4.5rem] flex items-center justify-center rounded-full bg-[#55e6a5] '>
                    <DevicePhoneMobileIcon className='md:w-[4rem] md:h-[4rem] w-[3.5rem] h-[3.5rem] text-black'/>

                </div>
                <div>
                    <h1 className='text-[25px] mb-[0.2rem] font-semibold text-white'>Phone</h1>
                    <p className='text-[17px] w-[90%] text-white opacity-60'>+8801845470747  </p>
                </div>
        
            </div>
            <div className='flex items-center space-x-6'>
                <div className='md:w-[6.5rem] md:h-[6rem] w-[5rem] h-[4.5rem] flex items-center justify-center rounded-full bg-[#55e6a5] '>
                    <EnvelopeIcon className='md:w-[4rem] md:h-[4rem] w-[3.5rem] h-[3.5rem] text-black'/>

                </div>
                <div>
                    <h1 className='text-[25px] mb-[0.2rem] font-semibold text-white'>Email</h1>
                    <p className='text-[17px] w-[90%] text-white opacity-60'>mhshuvo503948@gmail.com <br/> mahmudul.hassan1@g.bracu.ac.bd</p>
                </div>
        
            </div>
        </div>
        <div className='w-[80%] mt-[3rem] mx-auto grid grid-cols-1 md:grid-cols-2 items-center justify-between border-b-[1px] pb-[6rem] border-gray-400'>
            <div className='text-[25px] mb-[2rem] md:mb-0 font-bold text-yellow-400 opacity-80 uppercase ml-20'>
                Lets Connect 
            </div>
            <div data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine" className='flex items-center space-x-6'>
                <a href='https://www.linkedin.com/in/mahmudul-hassan-shuvo-5810781a7/' className='text-[16px] text-white opacity-80 font-semibold'><FaLinkedin className='h-[20px] w-[20px]'/>LinkedIn</a>
                <a href='https://github.com/MahmudShuvo' className='text-[16px]  text-white opacity-80 font-semibold'><FaGithub className='h-[20px] w-[20px]'/>GitHub</a>
                <a href='https://www.facebook.com/speaakout.spshuvo' className='text-[16px]  text-white opacity-80 font-semibold'><FaFacebook className='h-[20px] w-[20px]'/>Facebook</a>
                <a href='https://www.instagram.com/_mahmud_shuvo/' className='text-[16px]  text-white opacity-80 font-semibold'><FaInstagram className='h-[20px] w-[20px]'/>Instagram</a>
            </div>
        </div>
        <div>
            <div className='w-[80%] mt-[2rem] mx-auto grid grid-cols-1 md:grid-cols-2 items-center justify-between'>
                <div className='text-[16px] mb-[2rem] md:mb-0 text-white opacity-30'>
                    Mahmudul Hassan 2024 | @All Rights Reserved
                </div>
                <div className='flex items-center space-x-10'>
                    <p className='text-[16px] text-white opacity-30'>Terms & Conditions</p>
                    <p className='text-[16px] text-white opacity-30'>Privacy Policy</p>
                    <p className='text-[16px] text-white opacity-30'>Know More</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer