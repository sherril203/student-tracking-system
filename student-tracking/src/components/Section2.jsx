import React, { useEffect, useState } from 'react'
import axios from "axios"
const Section2 = () => {
    const [record,setrecord]=useState([])
   const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
    const fetchdata=async()=>{
        try{
            const response = await axios.get(`${BACKEND_URL}/getdata`);
        setrecord(response.data.message)
        }
        catch(err){console.log(err)}
    }
    const updatedata=async()=>{
        const response = await axios.put(`${BACKEND_URL}/update/${id}`);
        fetchdata()
    }
    const deletedata=async()=>{
        const response = await axios.delete(`${BACKEND_URL}/delete/${id}`);
        fetchdata()
    }
    useEffect(()=>{
        fetchdata()
    },[])
  return (
    <div>
      <p className='font-bold text-2xl'>Record List</p>
      {
        record.map((item,index)=>(
            <div key={index} className='border p-4 mb-2 flex justify-between '>
            <div >
                <p>Name:{item.student_name}</p>
                <p>Date:{item.date}</p>
                <p>Status:{item.status}</p>
                <p>Marked By:{item.marked_by}</p>
            </div>
            <div className='flex gap-2'>
                 <button className='bg-green-600 text-white'  onClick={()=>updatedata(item._id)}>Update</button>
                 <button className='bg-red-600 text-white'  onClick={()=>deletedata(item._id)}>Delete</button>
            </div>
            </div>
        ))
      }
    </div>
  )
}

export default Section2
