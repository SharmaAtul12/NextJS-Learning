import React from 'react'

// Isko Async Bnaya Kyuki ke Params ek promise return krta hai to usme time lgta hai..
async function page({params}) {
   const userName = await params.username
  return (
    <div> User : {userName} </div>
  )
}

export default page