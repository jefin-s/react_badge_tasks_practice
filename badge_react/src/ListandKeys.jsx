import React, { useState } from 'react'

const ListandKeys = () => {
    const [names,setNames]=useState(["jefin","Afin","Sathyekkal"])
  return (
    <div>
        
            <ul>
{
    names.map((item)=>{
        return  <li  key={item}>{item}</li>
    })
}
            </ul>
        


        
    </div>
  )
}

export default ListandKeys