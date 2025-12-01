import React from 'react'
import { useState } from 'react'

const Inputcolor = () => {
    const[value,setValue]=useState('')
  return (
    <div>
       <h1>Name is:{value}</h1>
       <input type="color" onChange={(e)=>setValue(e.target.value)}/>
       <div style={{height:'500px',width:'500px',backgroundColor:value}}>

       </div>

    </div>
  )
}

export default Inputcolor