'use client'
import { useParams } from 'next/navigation'
import React from 'react'

function page() {
  const {city} = useParams();
  return (
    <div className='text-white w-[50%] mt-[200px]'>
      <h1 className='text-2xl text-amber-600'>Description</h1>
      <div className='mt-5 ml-3 text-xl'>{city} Is The Best City</div>
    </div>
  )
}

export default page