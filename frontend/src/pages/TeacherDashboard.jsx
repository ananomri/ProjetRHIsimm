import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/dashboard/Navbar.jsx';
import Sidebar from '../components/TeacherDashboard/Sidebar.jsx';

const TeacherDashboard = () => {
  return (
    <div className='flex h-screen bg-gray-100'>
      <Sidebar />
      <div className='flex-1 flex flex-col ml-64'>
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
};

export default TeacherDashboard;
