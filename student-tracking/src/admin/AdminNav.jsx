import React from 'react'
import { Link } from 'react-router'
const AdminNav = () => {
  return (
    <div className='flex flex-wrap justify-between items-center p-3 bg-green-600'>
        <div className='flex p-2 text-white'>
<p className='font-bold text-2xl'>Admin Panel</p>
        </div>
        <div className=' text-white'>
            <nav >
                <ul className='flex gap-5 p-2 mt-2 text-xl '>
                    
                    <li><Link to="/attendence" className='text-white hover:text-green-300'>Attendence</Link></li>
                    <li><Link to="/" className='text-white hover:text-green-300'>Report</Link></li>
                </ul>
            </nav>

        </div>
        <div className='flex gap-2 text-white'>
            <button className='border-2 p-2 rounded text-white text-xl hover:text-green-300 '><Link to="/adminlogin">Logout</Link></button>
        </div>
    </div>
  )
}

export default AdminNav