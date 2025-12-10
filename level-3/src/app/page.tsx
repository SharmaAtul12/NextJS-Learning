import Button from '@/Button'
import React, { ChangeEvent, useRef } from 'react'

function page() {

  const input = useRef<HTMLInputElement>(null);
  const handleChange = (e: ChangeEvent) => {}
  const handleSubmit = (e : React.FormEvent) => {}
  const handleClick = (e: React.MouseEvent ) => {}

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <Button color={"red"} border={false}/>
        <input type="text" ref={input} onChange={handleChange} />
        <button onClick={handleClick}></button>
      </form>
    </div>
  )
}

export default page