import React, { useState } from 'react'
import { Link } from 'react-router'
import { useNavigate } from 'react-router'
import axios from "axios"
  const initialstate={email:"",password:""}
const AdminLogin = () => {
    const [formdata,setformdata]=useState(initialstate)
      const navigate = useNavigate();
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
    const handleChange=(e)=>{
        const { name, value } = e.target;
    setformdata(prev => ({
      ...prev,
      [name]: value
    }));
    }
const handleSubmit = async (e) => {
 e.preventDefault()

 try {
   const response = await axios.post(
     `${BACKEND_URL}/adminlogin`,
     formdata
   )

   console.log("Login Success:", response.data)

   const token = response.data.token
   const userId = response.data.id

   if (token) {
     localStorage.setItem("token", token)
     localStorage.setItem("userId", userId)
   }

   navigate('/admin')

 } catch (err) {
   console.log("Login failed:", err)
 }
}

  return (
    <div className='flex justify-center items-center min-h-screen px-3 p-4'>
        <form action="" className='border-2 drop-shadow-current p-2 rounded w-full max-w-md p-10 ' onSubmit={handleSubmit}>
          <p className='font-bold text-center text-2xl'>Login</p>
            <div  className='flex flex-col mb-3'>
                <label htmlFor="">email</label>
                <input type="email" name="email" placeholder='enter email' className='border-2 p-2 w-full rounded '
                value={formdata.email}
              onChange={handleChange}/>
            </div>
            <div  className='flex flex-col mb-3'>
                <label htmlFor="">Password</label>
                <input type="password" name="password" placeholder='enter password' className='border-2 p-2 w-full rounded'
                value={formdata.password}
              onChange={handleChange}
/>
            </div>
            <div>     
                <button className='border-2 p-2 rounded px-4 py-2 w-full text-white bg-green-600 hover:text-green-300' type="submit">Login</button>
            </div>
            <div className='p-3'>
                <p>not registered <Link to="/adminsign" className='text-blue-500 font-bold'>Sign Up</Link> </p> 
            </div>
            
        </form>
    </div>
  )
}

export default AdminLogin