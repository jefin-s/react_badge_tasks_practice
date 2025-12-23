// import React, { useRef } from "react";
// import { Component } from "react";
// class Class extends Component{
//     render(){
//         const inputref=useRef(null)
//         console.log(inputref);
        
//         return (
//             <div>
//                 <h1>Iam a class Component</h1>
//             </div>
//         )
//     }
// }

// export default Class

import React from 'react'
import { useRef } from 'react';


const Class = () => {
     const inputref=useRef(null)
        console.log(inputref);
        const handleClick=()=>{
            inputref.current.focus()
        }
        
  return (
    <div>

        <input type="text" ref={inputref}/>

        <button  onClick={handleClick}>Focus</button>
      
    </div>
  )
}

export default Class
