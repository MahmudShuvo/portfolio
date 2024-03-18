import React from 'react'
import SliderCertificate from './SliderCertificate'

interface Props{
    image:string;
    talk:string;

}

const Certificates = () => {
  return (
    <div className='bg-[#02050a] pt-[4rem] md:pt-[8rem] pb-[1rem]'>
        <h1 className='heading'>Certifi<span className='text-yellow-400'>cations</span></h1>
        <div className='pt-[5rem] pb-[4rem] w-[80%] mx-auto'>
           {/* SliderCertificate */}
           <SliderCertificate/>
           
           
           
           
        </div>
    </div>
  )
}

export default Certificates