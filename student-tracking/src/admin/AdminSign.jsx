import { useState } from 'react';
import React from 'react'
import { Link } from 'react-router'
import { useNavigate } from 'react-router';
import axios from "axios"
const initialState = { email: "", username: "", password: "" }

const AdminSign = () => {
    const [formdata, setformdata] = useState(initialState)
      const navigate = useNavigate();
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
    const handleChange = (e) => {
        const { name, value } = e.target;
        setformdata(prev => ({
            ...prev,
            [name]: value
        }));
    }
    const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("Submitting form:", formdata);  

  try {
    const response = await axios.post(`${BACKEND_URL}/adminSignup`, formdata);
    console.log('Signup success:', response.data);

       setTimeout(() => {
      navigate('/adminlogin');
    }, 1000);

  } catch (err) {
    console.log('Signup error');  
  }
};
    return (
        <div className='flex justify-center items-center min-h-screen px-4'>
            <form className='border-2 p-2 rounded w-full max-w-md p-10' onSubmit={handleSubmit}>
                <p className='font-bold text-center text-2xl'>Admin Sign Up</p>
                <div className='flex flex-col mb-3'>
                    <label>Username </label>
                    <input type="text"
                        id="username"
                        name="username" placeholder='enter username' className='border-2 p-2 w-full'
                        onChange={handleChange} value={formdata.username} />
                </div>

                <div className='flex flex-col mb-3'>
                    <label>Enter email</label>
                    <input type="email"
                        id="email"
                        name="email" placeholder='enter email' className='border-2 p-2 w-full' onChange={handleChange} value={formdata.email} />
                </div>

                <div className='flex flex-col mb-3'>
                    <label>Password</label>
                    <input type="password"
                        className='border-2 p-2 w-full '
                        id="password"
                        name="password" placeholder='enter password' onChange={handleChange} value={formdata.password} />
                </div>

                <div>
                   
                        <button className='border-2 p-2 rounded px-4 py-2  bg-green-600 w-full text-white hover:text-green-300'  type="submit">Sign Up</button>

                </div>

                <div className='p-3'>
                    <p>Already registered <Link to="/adminlogin" className='text-blue-500 font-bold'>Login</Link></p>
                </div>
            </form>
        </div>
    )
}

export default AdminSign