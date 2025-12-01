import React, { useEffect, useState } from 'react'
import axios from 'axios'
const Users = () => {
 const[datas,setData]=useState([])
    
    useEffect(()=>{
        console.log("api started to feth")
        const fetchuserList=async()=>{
        try{
            const response=await axios('https://jsonplaceholder.typicode.com/posts')
            const data=response.data
           
            
            setData(data)
        }
        catch(err){
            console.log(err);
            

        }
    }
        fetchuserList()
    },[])
  return (
    <div>Users
    <ul>
        {
        datas.map((item)=>{
            return <li key={item.id}>{item.title}</li>
        })
        }

    </ul>
    </div>
  )
}

export default Users