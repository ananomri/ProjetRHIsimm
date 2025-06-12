import React, { useEffect, useState } from 'react'
import axios from 'axios';

const AttendanceReport = () => {
    const [report, setReport] = useState([]); // Changed to array since backend returns array
    const [limit, setLimit] = useState(3);
    const [skip, setSkip] = useState(0);
    const [dateFilter, setDateFilter] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchReport = async () => {
        try {
            setLoading(true);
            const query = new URLSearchParams({ limit, skip });
            if (dateFilter) {
                query.append('date', dateFilter);
            }
            const response = await axios.get(`http://localhost:3100/api/attendance/report?${query.toString()}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            
            if (response.data.success) {
                if (skip === 0) {
                    setReport(response.data.report); // Changed from groupData to report
                } else {
                    setReport(prevData => [...prevData, ...response.data.report]);
                }
            }
            setLoading(false);
        } catch (error) {
            alert(error.message);
            setLoading(false);
        }
    }

    const handleDateChange = (e) => {
        setDateFilter(e.target.value);
    }

    useEffect(() => {
        fetchReport();
    }, [dateFilter, limit, skip]);

    const handleLoadmore = () => {
        setSkip(prevSkip => prevSkip + limit);
    }

    return (
        <div className='min-h-screen p-10 bg-white'>
            <h2 className='text-center text-2xl font-bold'>Attendance Report</h2>
            <div className='mb-4'>
                <h2 className='text-xl font-semibold'>Filter by Date</h2>
                <input 
                    type="date" 
                    className='border bg-gray-100 p-2 rounded' 
                    value={dateFilter}
                    onChange={handleDateChange}
                />
            </div>
            {loading ? (
                <div> Loading ....</div>
            ) : report.length === 0 ? (
                <div>No attendance records found</div>
            ) : (
                <div className='mt-4 border-b'>
                    <table className='w-full' border="1" cellPadding="10">
                        <thead>
                            <tr>
                                <th>S No</th>
                                <th>Employee Name</th>
                                <th>Department</th>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {report.map((data, i) => (
                                <tr key={`${data.employeeId}-${data.date}`}>
                                    <td>{i + 1}</td>
                                    <td>{data.employeeName}</td>
                                    <td>{data.dep_name}</td>
                                    <td>{data.date}</td>
                                    <td>{data.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <button 
                        className='px-4 py-2 border bg-gray-100 text-lg font-semibold mt-4' 
                        onClick={handleLoadmore}
                    >
                        Load More
                    </button>
                </div>
            )}
        </div>
    )
}

export default AttendanceReport