import React, { useState, useEffect } from 'react'
import { fetchDepartments } from '../../utils/EmployeeHelper'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const Edit = () => {
    const navigate = useNavigate()
    const { id } = useParams()
    
    const [departments, setDepartments] = useState([])
    const [employee, setEmployee] = useState({
        name: "",
        maritalStatus: "",
        handicapStatus: "",
        designation: "",
        salary: 0,
        department: "",
        employeeId: ""
    })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const getDepartments = async () => {
            const departments = await fetchDepartments()
            setDepartments(departments)
        }
        getDepartments()
    }, [])

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await axios.get(`http://localhost:3100/api/employee/${id}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                })
                if (response.data.success) {
                    const employeeData = response.data.employee
                    setEmployee({
                        name: employeeData.userId.name,
                        employeeId: employeeData.employeeId,
                        maritalStatus: employeeData.maritalStatus,
                        handicapStatus: employeeData.handicapStatus,
                        designation: employeeData.designation,
                        salary: employeeData.salary,
                        department: employeeData.department?._id || ""
                    })
                }
                setLoading(false)
            } catch (error) {
                setLoading(false)
                if(error.response && !error.response.data.success) {
                    setError(error.response.data.error)
                    alert(error.response.data.error)
                }
            }
        }
        fetchEmployee()
    }, [id])

    const handleChange = (e) => {
        const { name, value } = e.target
        setEmployee(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.put(
                `http://localhost:3100/api/employee/${id}`,
                employee,  // Send the employee state directly
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            )

            if (response.data.success) {
                navigate(`/admin-dashboard/employees`)
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                setError(error.response.data.error)
                alert(error.response.data.error)
            }
            console.log(error)
        }
    }

    if (loading) return <div>Loading ....</div>
    if (error) return <div className="text-red-500 p-4">Error: {error}</div>



    return (
        <div className='max-w-4xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md'>
            <h2 className='text-2xl font-bold mb-6'>Edit Employee</h2>
            <form onSubmit={handleSubmit}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Name
                        </label>
                        <input
                            type='text'
                            name="name"
                            value={employee.name || ''}
                            onChange={handleChange}
                            placeholder='Insert Name'
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>
          
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Employee CIN
                        </label>
                        <input
                            type='text'
                            name="employeeId"
                            value={employee.employeeId || ''}
                            onChange={handleChange}
                            placeholder='Employee ID'
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>
     
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Marital Status
                        </label>
                        <select
                            name="maritalStatus"
                            onChange={handleChange}
                            value={employee.maritalStatus || ''}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        >
                            <option value="">Select Status</option>
                            <option value="single">Single</option>
                            <option value="married">Married</option>
                            <option value="divorced">Divorced</option>
                            <option value="widowed">Widowed</option>
                        </select>
                    </div>
                    
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Handicap Status
                        </label>
                        <select
                            name="handicapStatus"
                            value={employee.handicapStatus || ''}
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        >
                            <option value="" disabled>Select status</option>
                            <option value="none">No disability</option>
                            <option value="physical">Physical disability</option>
                            <option value="visual">Visual impairment</option>
                            <option value="hearing">Hearing impairment</option>
                            <option value="mental">Mental health condition</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Designation
                        </label>
                        <input
                            type='text'
                            name="designation"
                            onChange={handleChange}
                            value={employee.designation || ''}
                            placeholder='Designation'
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>
                   
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Salary
                        </label>
                        <input
                            type='number'
                            name="salary"
                            value={employee.salary || ''}
                            onChange={handleChange}
                            placeholder='Salary'
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>
                    
                    <div className='col-span-2'>
                        <label className='block text-sm font-medium text-gray-700'>
                            Department  
                        </label>
                        <select
                            name="department"
                            value={employee.department || ''}
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        >
                            <option value="">Select Department</option>
                            {departments.map(dep => (
                                <option key={dep._id} value={dep._id}>{dep.dep_name}</option>
                            ))}
                        </select>
                    </div>
                </div>
                
                <button
                    type="submit"
                    className='w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded'
                >
                    Update Employee
                </button>
            </form>
        </div>
    )
}

export default Edit