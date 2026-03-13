import React from 'react'
import { Link } from 'react-router'
const Section1 = () => {
  return (
    <div>
      <div className='flex gap-2 m-2 p-2'>
        <p className='text-2xl font-bold'>Students Data </p> 
      <Link to="/addstudent">
      <button className='bg-blue-600 rounded  text-white font-bold p-3 border mx-3'>+ Add Student Data</button>
      </Link>
      
      </div>
     
    </div>
  )
}

export default Section1