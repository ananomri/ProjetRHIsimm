import React from 'react'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react';
import axios from 'axios';
import { AttendanceHelper } from '../../utils/AttendanceHelper'
import { columns } from '../../utils/AttendanceHelper'
import DataTable from 'react-data-table-component';

const Attendance = () => {
    const [attendance, setAttendance] = useState([]);
    const [Loading, setLoading] = useState(false);
    const [filteredAttendance, setfilteredAttendance] = useState('');
    
    const statusChange=()=>{
        fetchAttendance();
    }

    const fetchAttendance = async () => {
        setLoading(true);
        try {
            const response = await axios.get('http://localhost:3100/api/attendance', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
    
            if (response.data.success) {
                let sno = 1;
                const data = response.data.attendance.map((att) => {
                    const employee = att.employeeId;
                    const department = employee?.department;  // Optional chaining to handle null
    
                    return {
                        employeeId: employee ? employee.employeeId : "Deleted Employee", // Check if employee exists
                        sno: sno++,
                        department: department ? department.dep_name : "No Department", // Check if department exists
                        name: employee ? employee.userId.name : "Unknown", // Check if employee exists
                        action: <AttendanceHelper status={att.status} employeeId={employee ? employee.employeeId : ""} statusChange={statusChange} />
                    };
                });
    
                setAttendance(data);
                setfilteredAttendance(data);
            }
        } catch (error) {
            console.error("Error fetching employees:", error);
            if (error.response) {
                alert(error.response.data.error || "Failed to fetch employees");
            } else {
                alert("Network error. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        fetchAttendance();
    }, []);
    const handleFilter = (e) => {
        const searchValue = e.target.value.toLowerCase();
        const records = attendance.filter((emp) =>
            emp.employeeId.toLowerCase().includes(searchValue) ||
            emp.department.toLowerCase().includes(searchValue) ||
            emp.name.toLowerCase().includes(searchValue)
        );
        setfilteredAttendance(records);
    };
  
if(!filteredAttendance){
    return <div>Loading...</div>;
}

    return (
        <div className='p-6'>
            <div className='text-center'>
                <h3 className='text-2xl font-bold'>Manage Attendance</h3>
            </div>
            <div className='flex justify-between items-center mt-4'>
                <input
                    type="text"
                    placeholder='Search employees...'
                    className='px-4 py-2 rounded border border-gray-300'
                    onChange={handleFilter}
                />
                <p className='text-2xl'>Mark Employees for <span className='font-bold underline'>{new Date().toISOString().split("T")[0]}{""}</span></p>
                <Link
                    to="/admin-dashboard/attendance-report"
                    className='px-4 py-2 bg-teal-600 rounded text-white hover:bg-teal-700 transition-colors'
                >
Attendance Report
                </Link>
            </div>
            <div className='bg-white rounded-lg shadow overflow-hidden'>
                <DataTable
                    columns={columns}
                    data={filteredAttendance}
                    pagination
                />
            </div>
        </div>
    )
}

export default Attendance
