import React from 'react'
import { Outlet } from 'react-router-dom'
import  Navbar  from '../components/dashboard/Navbar.jsx';
import Sidebar from '../components/EmployeeDashboard/Sidebar.jsx'
const EmployeeDashboard = () => {
  return (
    <div className='flex h-screen bg-gray-100'>
    <Sidebar/>
    <div className='flex-1 flex flex-col ml-64'>
        <Navbar/>
        <Outlet/>
    </div>
</div>
  )
}

export default EmployeeDashboard
