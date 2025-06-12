import React from 'react';
import { useAuth } from '../../context/authContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  
  return (
    <div className='flex justify-between items-center h-16 bg-teal-600 px-6 shadow-md text-white'>
      <p >Welcome, {user?.name || 'Admin'}</p>
      <button 
        onClick={logout}
        className='bg-white text-teal-600 px-4 py-1.5 rounded-lg font-medium hover:bg-gray-100 transition-colors shadow-sm'
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;