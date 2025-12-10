'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

function Navbar() {
  const path = usePathname();
  return (
    <div className='bg-white w-full h-[70px] flex text-black justify-between items-center px-5 fixed top-0'>
      <div className='font-bold text-2xl'>
        🌍 Travel Guide
      </div>
      <div className='flex gap-4 font-semibold'>
        <Link href={"/"} className={path === "/" ? "text-blue-500" : ""}>Home</Link>
        <Link href={"/destinations"} className={path === "/destinations" ? "text-blue-500" : ""}>Destinations</Link>
        <Link href={"/contact"} className={path === "/contact" ? "text-blue-500" : ""}>Contact-Us</Link>
      </div>

    </div>
  )
}

export default Navbar