import React, { useEffect, useState } from 'react'
import axios from "axios"
const Section2 = () => {
  const [record, setrecord] = useState([])
  const [editData, setEditData] = useState(null)
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
  const fetchdata = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/getdata`);
      setrecord(response.data.message)
    }
    catch (err) { console.log(err) }
  }
  const updatedata = async (id,data) => {
    const response = await axios.put(`${BACKEND_URL}/update/${id}`,data);
    fetchdata()
  }
  const deletedata = async (id) => {
    const response = await axios.delete(`${BACKEND_URL}/delete/${id}`);
    fetchdata()
  }
const handleEdit = (item) => {
  setEditData(prev => (prev && prev._id === item._id ? null : item))
}
const handleUpdate = async (e) => {
  e.preventDefault()

  try {
    await axios.put(`${BACKEND_URL}/update/${editData._id}`, editData)
    fetchdata()        
    setEditData(null)  
  } catch (err) {
    console.log(err)
  }
}
  const StatusColor = (status) => {
    if (status === "Present") return "text-green-600"
    if (status === "Absent") return "text-red-600"
    if (status === "Leave") return "text-blue-600"
    if (status === "Late") return "text-yellow-600"
    return "text-gray-600"
  }
  useEffect(() => {
    fetchdata()
  }, [])
  return (
    <div>
      <p className='font-bold text-2xl m-3'>Record List</p>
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

    <div className="mb-2">
      <label>Status</label>
      <select
        value={editData.status}
        onChange={(e) =>
          setEditData({ ...editData, status: e.target.value })
        }
        className="border p-2 w-full"
      >
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
        <option value="Late">Late</option>
        <option value="Leave">Leave</option>
      </select>
    </div>
     <div className="mb-2">
      <label>Marked by</label>
      <input
        type="text"
        value={editData.marked_by}
        onChange={(e) =>
          setEditData({ ...editData, marked_by: e.target.value })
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
      <div className="overflow-x-auto m-3 border rounded ">
        <table className="min-w-full border border-gray-300 shadow-md rounded-lg overflow-hidden ">
          <thead className="bg-gray-800 text-white  text-xl">
            <tr >
              <th className='p-3' >Name</th>
              <th className='p-3'>Date</th>
              <th className='p-3'>Status</th>
              <th className='p-3'>Marked By</th>
              <th className='p-3'></th>
              <th className='p-3'></th>
            </tr>
          </thead>

          <tbody>
            {record.map((item, index) => (
              <tr key={index} className="border-b hover:bg-gray-100 transition duration-200">
                <td className="py-3 px-4 text-center">{item.student_name}</td>
                <td className="py-3 px-4 text-center">{item.date}</td>
                <td className="py-3 px-4 text-center">
                  <span className={`font-semibold ${StatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">{item.marked_by}</td>
                <td className="py-3 px-4 text-center">
                  <button className='bg-green-600 text-white px-2 p-2 rounded'
                    onClick={() => handleEdit(item)}>Update</button>
                </td>
                <td className="py-3 px-4 text-center">
                  <button className='bg-red-600 text-white px-2 p-2 rounded'
                    onClick={() => deletedata(item._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  )
}

export default Section2
