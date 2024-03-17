import React from 'react'
import Slider from './Slider'



const Recomandation = () => {
  return (
    <div className='bg-[#02050a] pt-[4rem] md:pt-[8rem] pb-[1rem]'>
        <h1 className='heading'>Recommandation <span className='text-yellow-400'>& Certifications</span></h1>
        <div className='pt-[5rem] pb-[4rem] w-[80%] mx-auto'>
           {/* slider */}
           <Slider/>
           
           
           
        </div>
    </div>
  )
}

export default Recomandation