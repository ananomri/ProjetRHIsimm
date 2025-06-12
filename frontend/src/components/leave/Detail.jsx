import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'

const Detail = () => {
    const { id } = useParams()
    const [leave, setLeave] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    
const navigate = useNavigate()
    useEffect(() => {
        const fetchLeave = async () => {
            try {
                const response = await axios.get(`http://localhost:3100/api/leave/detail/${id}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                })
                if (response.data.success) {
                    setLeave(
                        response.data.leave,
                    )
                }
            } catch (error) {
                setError(error.response?.data?.error || "Failed to fetch employee details")
                console.error("Fetch error:", error)
            } finally {
                setLoading(false)
            }
        };
        fetchLeave()
    }, [id])
    const changeStatus = async (id, status) => {
        try {
          const response = await axios.put(
            `http://localhost:3100/api/leave/${id}`,
            { status },
            {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                'Content-Type': 'application/json'
              }
            }
          );
      
          if (response.data.success) {
            navigate('/admin-dashboard/leaves'); // Redirect on success
          }
        } catch (error) {
          // Show a simple error message
          const errorMsg = error.response?.data?.error || "Failed to update leave status.";
          alert(errorMsg); // Or use a toast notification
        }
      };

    return (
        <>
        {leave ? (
        <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md'>
            <h2 className='text-2xl font-bold mb-8 text-center'>Leave Details</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div>
                    <img 
                        src={`http://localhost:3100/${leave.employeeId.userId.profileImage}` 
                            } 
                        className='rounded-full border w-72' 
                    />
                </div>
                <div>
                    <div className='flex space-x-3 mb-2'>
                        <p className='text-lg font-bold'>Name:</p>
                        <p className='font-medium'>{leave.employeeId?.userId?.name || 'N/A'}</p> 
                                           </div>
                    <div className='flex space-x-3 mb-2'>
                        <p className='text-lg font-bold'>Employee ID:</p>
                        <p className='font-medium'>{leave.employeeId.employeeId}</p>
                    </div>
                    <div className='flex space-x-3 mb-2'>
                        <p className='text-lg font-bold'>LeaveType</p>
                        <p className='font-medium'>
                            {leave.leaveType}
                        </p>
                    </div>
                    <div className='flex space-x-3 mb-2'>
                        <p className='text-lg font-bold'>Reason:</p>
                        <p className='font-medium'>{leave.reason}</p>
                    </div>
                    <div className='flex space-x-3 mb-2'>
                        <p className='text-lg font-bold'>Department:</p>
                        <p className='font-medium'>{leave.employeeId.department.dep_name}</p>
                    </div>
                    <div className='flex space-x-3 mb-2'>
                        <p className='text-lg font-bold'>Start Date:</p>
                        <p className='font-medium'>{new Date(leave.startDate).toLocaleDateString()}</p>
                    </div>
                    <div className='flex space-x-3 mb-2'>
                        <p className='text-lg font-bold'>End Date:</p>
                        <p className='font-medium'>{new Date(leave.endDate).toLocaleDateString()}</p>
                    </div>
                    <div className='flex space-x-3 mb-2'>
                        <p className='text-lg font-bold'>
                            {leave.status==="Pending"?"Action" :"Status:"}
                            </p>
                            {leave.status==="Pending"?(
                                <div className='flex space-x-2' >
                                    <button className='px-2 py-0.5 bg-teal-300 hover:bg-teal-400'onClick={()=>changeStatus(leave._id,"Approved")}>Approve</button>
                                    <button className='px-2 py-0.5 bg-red-300 hover:bg-red-400' onClick={()=>changeStatus(leave._id,"Rejected")}>Reject</button>
                                </div>
                            ):
                        <p className='font-medium'>{leave.status}</p>}
                    </div>
                </div>
            </div>
        </div>
    ):<div>Loading</div>}
    </>
    )
}
export default Detail