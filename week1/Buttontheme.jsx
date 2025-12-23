import React from 'react'
import { useState } from 'react'
import Inputcolor from '../badge_react/src/Inputcolor'
import Trafficlight from '../badge_react/src/Trafficlight'
import Class from '../badge_react/src/Class'
import Child from '../props/Child'
import Focus from '../badge_react/src/FocusBlur'
import ListandKeys from '../badge_react/src/ListandKeys'
import Users from '../badge_react/src/useffect/Users'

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
    <Inputcolor/>
    <Trafficlight/>
    <Class/>
    <Child name={"jefin"} place={"Thirur"}/>
    <Child name={"Afin"} place={"Thirur"}/>
    <Child name={"Neha"} place={"Thirur"}/>
    <Focus/>
    <ListandKeys/>
    <Users/>
    
    </div>
  )
}

export default Buttontheme