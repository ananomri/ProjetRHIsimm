import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/authContext';

const List = () => {
  const [leaves, setLeaves] = useState(null);
  let sno = 1;
  const {user}= useAuth();
  const {id} = useParams();
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? '-' : date.toLocaleDateString();
    } catch {
      return '-';
    }
  };

  const fetchLeaves = async () => {
    try {
      const response = await axios.get(`http://localhost:3100/api/leave/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      console.log(response.data)
      if (response.data.success) {
        setLeaves(response.data.leaves);
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.message);
      }
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);
if (!leaves){
  return <div>Loading...</div>;
}
  return (
    <div className='p-6'>
      <div className='text-center'>
        <h1 className='text-2xl font-bold'>Manage Leaves</h1>
      </div>
      <div className='flex justify-between items-center '>
        <input
          type="text"
          placeholder='Search By Dep Name'
          className='px-4 py-0.5 border'
        />
        {user.role ==="employee" &&
        <Link
          to="/employee-dashboard/add-leave"
          className='bg-teal-600 text-white px-4 py-1 rounded-lg font-medium hover:bg-gray-700 transition-colors shadow-sm'
        >
          Add new Leave
        </Link>}
      </div>
      <table className='w-full text-sm text-left text-gray-500 '>
        <thead className='text-xs text-gray-700 uppercase bg-gray-50 border border-gray-200'>
          <tr>
            <th className='px-6 py-3'>SNO</th>
            <th className='px-6 py-3'>Leave Type</th>
            <th className='px-6 py-3'>From</th>
            <th className='px-6 py-3'>To</th>
            <th className='px-6 py-3'>Description</th>
            <th className='px-6 py-3'>Applied Date</th>
            <th className='px-6 py-3'>Status</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr
              key={leave._id}
              className='bg-white border-b dark:bg-gray-800 dark:border-gray-700'
            >
              <td className='px-6 py-3'>{sno++}</td>
              <td className='px-6 py-3'>{leave.leaveType || '-'}</td>
              <td className='px-6 py-3'>{formatDate(leave.startDate)}</td>
              <td className='px-6 py-3'>{formatDate(leave.endDate)}</td>
              <td className='px-6 py-3'>{leave.reason || '-'}</td>
              <td className='px-6 py-3'>{formatDate(leave.appIiedAt)}</td>
              <td className='px-6 py-3'>{leave.status || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default List;