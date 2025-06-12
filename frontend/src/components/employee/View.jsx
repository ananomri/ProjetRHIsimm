import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'

const View = () => {
    const { id } = useParams()
    const [employee, setEmployee] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await axios.get(`http://localhost:3100/api/employee/${id}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                })
                if (response.data.success) {
                    setEmployee({
                        ...response.data.employee,
                        // Ensure nested objects exist
                        userId: response.data.employee.userId || {},
                        department: response.data.employee.department || { dep_name: 'N/A' }
                    })
                }
            } catch (error) {
                setError(error.response?.data?.error || "Failed to fetch employee details")
                console.error("Fetch error:", error)
            } finally {
                setLoading(false)
            }
        };
        fetchEmployee()
    }, [id])

    if (loading) return <div className="text-center mt-10">Loading...</div>
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>
    if (!employee) return <div className="text-center mt-10">No employee data found</div>

    return (
        <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md'>
            <h2 className='text-2xl font-bold mb-8 text-center'>Employee Details</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div>
                    <img 
                        src={employee.userId?.profileImage 
                            ? `http://localhost:3100/${employee.userId.profileImage}` 
                            : '/default-profile.png'} 
                        className='rounded-full border w-72' 
                        alt="Profile" 
                    />
                </div>
                <div>
                    <div className='flex space-x-3 mb-5'>
                        <p className='text-lg font-bold'>Name:</p>
                        <p className='font-medium'>{employee.userId?.name || 'N/A'}</p>
                    </div>
                    <div className='flex space-x-3 mb-5'>
                        <p className='text-lg font-bold'>Employee ID:</p>
                        <p className='font-medium'>{employee.employeeId || 'N/A'}</p>
                    </div>
                    <div className='flex space-x-3 mb-5'>
                        <p className='text-lg font-bold'>Date of Birth:</p>
                        <p className='font-medium'>
                            {employee.dob ? new Date(employee.dob).toLocaleDateString() : 'N/A'}
                        </p>
                    </div>
                    <div className='flex space-x-3 mb-5'>
                        <p className='text-lg font-bold'>Gender:</p>
                        <p className='font-medium'>{employee.gender || 'N/A'}</p>
                    </div>
                    <div className='flex space-x-3 mb-5'>
                        <p className='text-lg font-bold'>Department:</p>
                        <p className='font-medium'>{employee.department?.dep_name || 'N/A'}</p>
                    </div>
                    <div className='flex space-x-3 mb-5'>
                        <p className='text-lg font-bold'>Marital Status:</p>
                        <p className='font-medium'>{employee.maritalStatus || 'N/A'}</p>
                    </div>
                    <div className='flex space-x-3 mb-5'>
                        <p className='text-lg font-bold'>Disability Status:</p>
                        <p className='font-medium'>{employee.handicapStatus || 'N/A'}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default View