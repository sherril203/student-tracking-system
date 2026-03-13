import React, { useState } from 'react'
import {Link, useNavigate} from 'react-router'
import axios from "axios"
const datas={
    student_id:'',
    student_name:'',
    date:'',
    status:'',
    marked_by:''
}
const StudentData = () => {
    const [data,setdata]=useState(datas)
    const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
    const navigate=useNavigate()
     const handleChange = (e) => {
        const { name, value } = e.target;
        setdata(prev => ({
            ...prev,
            [name]: value
        }));
    }
    const handleSubmit=async(e)=>{
       e.preventDefault()
       try{
         await axios.post(`${BACKEND_URL}/postdata`, data);
       setTimeout(()=>{
        navigate('/attendence')
       },1000)
       }
       catch(err){
        console.log('error',err)
       }
     
    }
  return (
    <div className='flex justify-center items-center min-h-screen px-4'>
        
        <form action="" className='border-2  rounded w-full max-w-md p-10' onSubmit={handleSubmit}>
            <p className="text-center font-bold text-2xl ">Student Data</p>
            <div className='flex flex-col mb-3'>
                <label htmlFor="">Student id</label>
                <input type="text" name="student_id" value={data.student_id} onChange={handleChange} className='border-2 p-2 w-full'/>
            </div>
            <div className='flex flex-col mb-3'>
                <label htmlFor="">Student name</label>
                <input type="text" name="student_name" value={data.student_name} onChange={handleChange} className='border-2 p-2 w-full'/>
            </div>
            <div className='flex flex-col mb-3'>
                <label htmlFor="">Date</label>
                <input type="date" name="date" value={data.date} onChange={handleChange} className='border-2 p-2 w-full'/>
            </div>
             <div className='flex flex-col mb-3'>
                <label htmlFor="">Status</label>
                <select name="status" value={data.status} onChange={handleChange} id="" className="border-2 p-2 w-full">
                    <option value="select status">select status</option>
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Late">Late</option>
                    <option value="Leave">Leave</option>
                </select>
            </div>
             <div className='flex flex-col mb-3'>
                <label htmlFor="">Marked By</label>
                <input type="text" name="marked_by" value={data.marked_by} onChange={handleChange} className='border-2 p-2 w-full'/>
            </div>
            <div>
                <button type="submit"
                className='border-2 p-2 rounded px-4 py-2 text-xl w-full text-white bg-blue-600 hover:text-blue-300'>Add Data</button>
            </div>
        </form>
    </div>
  )
}

export default StudentData
