import React from 'react'
import { useState } from 'react'
const Buttontheme = () => {
  const[color,setColor]=useState('')
  return (
    <div>
    {/* <button style={{backgroundColor:color=='1'?'red':'blue'}} onClick={()=>setColor('1')}>one</button>
    <button style={{backgroundColor:color==='2'?'yellow':'blue'}} onClick={()=>setColor('2')}>two </button>
    <button  style={{backgroundColor:color==='3'?'indigo':'blue'}} onClick={()=>{setColor('3')}}>three</button> */}

    
     <button style={{backgroundColor:color=='red'?'red':'blue'}} onClick={()=>setColor('red')}>one</button>
    <button style={{backgroundColor:color==='yellow'?'yellow':'blue'}} onClick={()=>setColor('yellow')}>two </button>
    <button  style={{backgroundColor:color==='indico'?'indigo':'blue'}} onClick={()=>{setColor('indico')}}>three</button>
    </div>
  )
}

export default Buttontheme