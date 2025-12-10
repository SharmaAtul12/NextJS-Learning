import React from 'react'

function cityLayout({children, description}) {
  return (
    <div className='w-full flex'>
      {children}
      {description}
    </div>
  )
}

export default cityLayout