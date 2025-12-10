'use client'
import { useRouter } from 'next/navigation'
import React from 'react'

function page() {
  const destinations = ['Paris', 'Tokyo', 'NewYork']
  const router = useRouter();

  return (
    <div className='flex justify-center items-center h-full text-white'>
      <div>
        <h3 className='text-white text-3xl font-semibold'>Choose Your Destination</h3>
        {destinations.map((desti, index) => (
          <div 
          key={index}
          onClick={() => router.push(`/destinations/${desti}`)}
          className='mt-5 w-[380px] h-[100px] rounded-2xl bg-white text-black hover:opacity-[0.5] transition-all px-5 py-8 font-semibold text-center text-2xl'>{desti}</div>
        ))}
      </div>
    </div>
  )
}

export default page