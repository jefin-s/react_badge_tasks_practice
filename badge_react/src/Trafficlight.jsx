import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Trafficlight = () => {

    const[light,setLight]=useState('red')
    useEffect(()=>{
        let timer
        if(light==='red'){
            timer=setTimeout(() => {
                setLight('green')
                
            },3000);
        }
        else if(light==='green')
        {
            timer=setTimeout(() => {
                setLight('yellow')
                
            }, 3000);
        }
        
        else if(light==='yellow')
        {
           timer= setTimeout(() => {
                setLight('red')
            },3000);
        }
        return(()=>clearTimeout(timer))
    },[light])

  return (
    <div  style={{display:'flex',flexDirection:'column', gap:8}}>

        <div style={{backgroundColor:light==='red'?'red':"black", height:'50px', width:'50px', borderRadius:"50%"}}>

        </div>

        <div  style={{backgroundColor:light==='green'?'green':"black", height:'50px', width:'50px', borderRadius:"50%"}}>

        </div>
        <div  style={{backgroundColor:light=='yellow'?'yellow':'black' ,height:'50px', width:'50px',borderRadius:"50%"}}>

        </div>
    </div>
  )
}

export default Trafficlight