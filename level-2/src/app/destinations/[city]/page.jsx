'use client'
import { useParams } from 'next/navigation'
import React from 'react'
import Image from 'next/image'
import paris from '@/assets/paris.jpg';
import tokyo from '@/assets/tokyo.jpg';
import newyork from '@/assets/newyork.jpg'

function page() {
  const {city} = useParams();
  return (
    <div className='text-white w-[50%] h-[600px] mt-[200px]'>
      <h1 className='text-2xl font-semibold text-cyan-500 ml-2'>Welcome To {city} ! Discover Amazing Sights And Culture Here</h1>
      <div className=' mt-10 ml-5'>
      {
        city == "Paris" && <Image src={paris} width={550} height={500} alt='Paris Image'/>
      }
      {
        city == "Tokyo" && <Image src={tokyo} width={550} height={500} alt='Paris Image'/>
      }
      {
        city == "NewYork" && <Image src={newyork} width={550} height={500} alt='Paris Image'/>
      }
      </div>
    </div>
  )
}

export default page