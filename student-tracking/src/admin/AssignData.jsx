import React,{useState,useEffect} from 'react'
import { Link } from 'react-router'
import axios from "axios"
const AssignData = () => {
      const [editData, setEditData] = useState(null)
    const [record,setrecord]=useState([])
       const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
        const fetchdata=async()=>{
            try{
                const response = await axios.get(`${BACKEND_URL}/getAssign`);
            setrecord(response.data.message)
            }
            catch(err){console.log(err)}
        }
        const updatedata=async(id)=>{
            const response = await axios.put(`${BACKEND_URL}/updateAssign/${id}`);
            fetchdata()
        }
        const deletedata=async(id)=>{
            const response = await axios.delete(`${BACKEND_URL}/deleteAssign/${id}`);
            fetchdata()
        }
        useEffect(()=>{
            fetchdata()
        },[])
        const handleEdit = (item) => {
          setEditData(prev => (prev && prev._id === item._id ? null : item))
        }
        const handleUpdate = async (e) => {
          e.preventDefault()
        
          try {
            await axios.put(`${BACKEND_URL}/updateAssign/${editData._id}`, editData)
            fetchdata()        
            setEditData(null)  
          } catch (err) {
            console.log(err)
          }
        }
  return (
    <div className='p-3'>
        <div className='flex gap-2'>     
      <p className='font-bold p-2 text-xl'>Assigned staff data</p>
      <Link to="/assign">
       <button className='bg-blue-600 text-white text-xl p-3 rounded'>Add assign data</button>
      </Link>
     
        </div>
         {editData && (
  <form onSubmit={handleUpdate} className="border p-4 m-3 rounded">

    <div className="mb-2">
      <label>Student Name</label>
      <input
        type="text"
        value={editData.student_name}
        onChange={(e) =>
          setEditData({ ...editData, student_name: e.target.value })
        }
        className="border p-2 w-full"
      />
    </div>
    <div className="mb-2">
      <label>Subject</label>
      <input
        type="text"
        value={editData.subject}
        onChange={(e) =>
          setEditData({ ...editData, subject: e.target.value })
        }
        className="border p-2 w-full"
      />
    </div>
  

     <div className="mb-2">
      <label>Assigned Staff</label>
      <input
        type="text"
        value={editData.assigned_staff}
        onChange={(e) =>
          setEditData({ ...editData, assigned_staff: e.target.value })
        }
        className="border p-2 w-full"
      />
    </div>
       <div className="mb-2">
      <label>Date</label>
      <input
        type="date"
        value={editData.date}
        onChange={(e) =>
          setEditData({ ...editData, date: e.target.value })
        }
        className="border p-2 w-full"
      />
    </div>

    <div className="flex gap-2">
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Save
      </button>

      <button
        type="button"
        onClick={() => setEditData(null)}
        className="bg-gray-600 text-white px-4 py-2 rounded"
      >
        Close
      </button>
    </div>

  </form>
)}
        <div className="overflow-x-auto m-3 border ">
    <table className="min-w-full border border-gray-300 shadow-md rounded-lg overflow-hidden ">
        <thead className="bg-gray-800 text-white  text-xl">
          <tr >
            <th className='p-3' >Student name</th>
            <th className='p-3'>Subject</th>
            <th className='p-3'>Assigned Staff</th>
            <th className='p-3'>Date</th>
            <th className='p-3'></th>
            <th className='p-3'></th>
          </tr>
        </thead>

        <tbody>
          {record.map((item,index)=>(
            <tr key={index} className="border-b hover:bg-gray-100 transition duration-200">
              <td className="py-3 px-4 text-center">{item.student_name}</td>
              <td className="py-3 px-4 text-center">{item.subject}</td>
              <td className="py-3 px-4 text-center">{item.assigned_staff}</td>
              <td className="py-3 px-4 text-center">{item.date}</td>
              <td className="py-3 px-4 text-center">
                <button className='bg-green-600 text-white px-2 p-2 rounded'
                  onClick={()=>handleEdit(item)}>Update</button>
              </td>
              <td className="py-3 px-4 text-center">
                <button className='bg-red-600 text-white px-2 p-2 rounded'
                  onClick={()=>deletedata(item._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
</div>
      

    </div>
  )
}

export default AssignData
