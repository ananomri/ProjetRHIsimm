import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
const AddDepartment = () => {
    const [department,setDepartment]= useState({
        dep_name: "",
        description: ""
    })
    const navigate= useNavigate();
    const handleChange = (e) => {
        const {name,value} = e.target;
        setDepartment({...department,[name]:value}) 
    }

     const handleSubmit =async (e) => {
        e.preventDefault();      
         try{
           const response = await axios.post("http://localhost:3100/api/department/add",department,{
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`            }
           })

           if(response.data.success){
            
navigate(`/admin-dashboard/departments`)
       }}catch(error){
if(error.response && !error.response.data.success ){
    alert(error.response.data.error)
     }
     console.log(error)
    }}
  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-white shadow-md rounded-md w-96">
              <h3 className='text-2xl font-bold mb-6'>Add New Department</h3>

        <form onSubmit={handleSubmit}>
            <div>
               <label  className='text-sm font-medium text-gray-700'>Department Name</label> 
               <input type='text' placeholder='Enter Department Name'     value={department.dep_name} // Ajout de la valeur ici
 className='mt-1 w-full p-2 border border-gray-300 rounded-md'  name='dep_name' onChange={handleChange} required />
            </div>
            <div className='mt-3'>
            <label className='block text-sm font-medium text-gray-700'>Description</label>
<textarea name="description" placeholder="Description" onChange={handleChange}     value={department.description || ""} // Ajout de la valeur ici
 className='mt-1 p-2 block w-full border border-gray-300 rounded-md' rows="4"></textarea>
            </div>
            <button type='submit' className='w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded'  >Add Department</button>
        </form>
    </div>
  )
}

export default AddDepartment
