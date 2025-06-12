import React from 'react'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react';
import axios from 'axios';
import { EmployeeButtons } from '../../utils/EmployeeHelper.jsx'
import { columns } from '../../utils/EmployeeHelper'
import DataTable from 'react-data-table-component';

const List = () => {
    const [employees, setEmployees] = useState([]);
    const [empLoading, setEmpLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Handicap status mapping
    const getHandicapDisplay = (status) => {
        const statusMap = {
            none: 'No disability',
            physical: 'Physical disability',
            visual: 'Visual impairment',
            hearing: 'Hearing impairment',
            mental: 'Mental health condition',
            other: 'Other'
        };
        return status ? (statusMap[status] || status) : 'Not specified';
    };

    useEffect(() => {
        const fetchEmployees = async () => {
            setEmpLoading(true);
            try {
                const response = await axios.get('http://localhost:3100/api/employee', {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                });

                if (response.data.success) {
                    let sno = 1;
                    const data = response.data.employees.map((emp) => ({
                        _id: emp._id,
                        sno: sno++,
                        dep_name: emp.department?.dep_name || 'N/A',
                        name: emp.userId?.name || 'N/A',
                        dob: emp.dob ? new Date(emp.dob).toLocaleDateString() : 'N/A',
                        email: emp.userId?.email || 'N/A',
                        handicap: getHandicapDisplay(emp.handicapStatus),
                        _handicapRaw: emp.handicapStatus, // Store raw value for sorting
                        profileImage: <img width={40} className='rounded-full' src={`http://localhost:3100/${emp.userId.profileImage}`}/>,

                        action: <EmployeeButtons Id={emp._id} />
                    }));

                    setEmployees(data);
                }
            } catch (error) {
                console.error("Error fetching employees:", error);
                if (error.response) {
                    alert(error.response.data.error || "Failed to fetch employees");
                } else {
                    alert("Network error. Please try again.");
                }
            } finally {
                setEmpLoading(false);
            }
        };

        fetchEmployees();
    }, []);

    // Filter employees based on search term
    const filteredEmployees = employees.filter(emp =>
        emp.dep_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase())||   
        emp.handicap.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className='p-6'>
            <div className='text-center'>
                <h3 className='text-2xl font-bold'>Manage Employees</h3>
            </div>
            <div className='flex justify-between items-center mb-4'>
                <input
                    type="text"
                    placeholder='Search employees...'
                    className='px-4 py-2 rounded border border-gray-300'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Link
                    to="/admin-dashboard/add-employee"
                    className='px-4 py-2 bg-teal-600 rounded text-white hover:bg-teal-700 transition-colors'
                >
                    Add New Employee
                </Link>
            </div>
            <div className='bg-white rounded-lg shadow overflow-hidden'>
                <DataTable
                    columns={columns}
                    data={filteredEmployees}
                    progressPending={empLoading}
                    pagination
                    highlightOnHover
                    responsive
                />
            </div>
        </div>
    )
}

export default List;