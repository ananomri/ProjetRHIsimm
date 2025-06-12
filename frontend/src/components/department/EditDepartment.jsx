import React, { useEffect ,useState } from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const EditDepartment = () => {
  const {id} = useParams();
    const navigate = useNavigate();
  const [department,setDepartment] = useState([]);
    const [depLoading,setDepLoading] = useState(false);
  useEffect(() => {
    const fetchDepartments = async () => {
     setDepLoading(true);
     try{
       const response = await axios.get(`http://localhost:3100/api/department/${id}`,{
         headers:{
           Authorization: `Bearer ${localStorage.getItem("token")}`
         }
       })
       if(response.data.success){
        setDepartment(response.data.department);
               }
             } catch(error){ 
if(error.response && !error.response.data.success ){
alert(error.response.data.error)
}
console.log(error)
                 }
                 finally{
                   setDepLoading(false);
                 }
               };
fetchDepartments();
                } ,[])

const handleChange = (e) => {
const {name,value} = e.target;
setDepartment({...department,[name]:value}) 
                }
                const handleSubmit = async (e) => {
                    e.preventDefault();
                    try{
                        const response = await axios.put(`http://localhost:3100/api/department/${id}`,department,{
                            headers:{
                                Authorization: `Bearer ${localStorage.getItem("token")}`
                            }
                        })
                        if(response.data.success){
                            navigate(`/admin-dashboard/departments`)
                            console.log(response.data)
                        }}catch(error){
                            console.log(error)
                            if(error.response && !error.response.data.success ){
                                alert(error.response.data.error)
                    }
                }
                   
}
return (
    <>{depLoading ?<div>Loading...</div>:
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-white shadow-md rounded-md w-96">
    <h3 className='text-2xl font-bold mb-6'>Edit Department</h3>

<form onSubmit={handleSubmit}>
  <div>
     <label  className='text-sm font-medium text-gray-700'>Department Name</label> 
     <input type='text' placeholder='Enter Department Name'     value={department.dep_name} // Ajout de la valeur ici
className='mt-1 w-full p-2 border border-gray-300 rounded-md'  name='dep_name' onChange={handleChange}  required />
  </div>
  <div className='mt-3'>
  <label className='block text-sm font-medium text-gray-700'>Description</label>
<textarea name="description" placeholder="Description" onChange={handleChange}     value={department.description} // Ajout de la valeur ici
className='mt-1 p-2 block w-full border border-gray-300 rounded-md' rows="4"></textarea>
  </div>
  <button type='submit' className='w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded'  >Edit Department</button>
</form>
</div>
}</>
)
}
export default EditDepartment
