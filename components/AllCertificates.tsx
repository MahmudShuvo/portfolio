import React from 'react'
import Image from 'next/image'

interface Props{
    name:string;
    image:string;
    talk:string;
}

const AllCertificates = ({name,image,talk}:Props) => {
    return (
      <div className='flex flex-col text-center justify-center'>
          <Image src={image} alt={name} width={300} height={300} objectFit='contain' className='mx-auto mb-[2rem] mt-5 '/>
         
          <h1 className='text-[25px] text-white mt-[1rem]'>{name}</h1>
          
          <p className='text-[16px] text-white oacity-50 w-[90%] md:w-[50%] mx-auto'>{talk}</p>
      </div>
    )
  }

export default AllCertificates