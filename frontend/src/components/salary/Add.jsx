import React, { useState, useEffect } from 'react'
import { fetchDepartments } from '../../utils/EmployeeHelper'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { getEmployees } from '../../utils/EmployeeHelper'
const Add = () => {
    const navigate = useNavigate()
    
    const [departments, setDepartments] = useState([])
    const [employee, setEmployee] = useState({
        employeeId: null,
        basicSalary:0,
        allowances: 0,
        salary: 0,
        deductions: 0,
        payDate: null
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


    const handleDepartment = async (e) => {
    const emps= await getEmployees(e.target.value)
    setEmployee(emps)
    }
  

    const handleChange = (e) => {
        const { name, value } = e.target
        setEmployee(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post(
                `http://localhost:3100/api/salary/add`,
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
            <h2 className='text-2xl font-bold mb-6'>Add Salary</h2>
            <form onSubmit={handleSubmit}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div >
                        <label className='block text-sm font-medium text-gray-700'>
                            Department  
                        </label>
                        <select
                            name="department"
                            value={employee.department || ''}
                            onChange={handleDepartment}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        >
                            <option value="">Select Department</option>
                            {departments.map(dep => (
                                <option key={dep._id} value={dep._id}>{dep.dep_name}</option>
                            ))}
                        </select>
                    </div>
          


                    <div className='col-span-2'>
                        <label className='block text-sm font-medium text-gray-700'>
                            Employee  
                        </label>
                        <select
                            name="employeeId"
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        >
                            <option value="">Select Employee</option>
                            {employee.map(emp => (
                                <option key={emp._id} value={emp._id}>{emp.employeeId}</option>
                            ))}
                        </select>
                    </div>
                    
                   

                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Basic Salary
                        </label>
                        <input
                            type='number'
                            name="basicSalary"
                            onChange={handleChange}
                            placeholder='Basic Salary'
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>
                   
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Allowances
                        </label>
                        <input
                            type='number'
                            name="allowances"
                            onChange={handleChange}
                            placeholder='Allowances'
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>
                    
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Deductions
                        </label>
                        <input
                            type='number'
                            name="deductions"
                            onChange={handleChange}
                            placeholder='Deductions'
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Pay Date
                        </label>
                        <input
                            type='date'
                            name="payDate"
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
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

export default Add