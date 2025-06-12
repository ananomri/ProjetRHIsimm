import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FaBuilding, 
  FaTachometerAlt,
  FaUsers,
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaCogs, 
  FaRegCalendar
} from 'react-icons/fa';
import { useAuth } from '../../context/authContext.jsx'; // Assuming you have a useAuth hook to get user info

const Sidebar = () => {
    const { user } = useAuth(); // Assuming you have a useAuth hook to get user info
  return (
    <div className="w-64 h-screen bg-gray-800 text-white p-4 fixed">
      {/* Header */}
      <div className="mb-6 p-4">
        <h3 className="bg-teal-600 h-12 flex items-center justify-center text-lg font-bold text-white rounded-lg shadow-md">
          <span className="mr-2">🏛</span>
          ISIMM Employee
        </h3>
      </div>

      {/* Navigation Links */}
      <div className="space-y-1">
        <NavLink 
          to="/employee-dashboard"
          className={({ isActive }) => 
            `flex items-center gap-3 p-3 rounded-lg transition-colors
            ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
          }
          end
        >
          <FaTachometerAlt className="text-lg" />
          <span>Dashboard</span>
        </NavLink>

        <NavLink 
          to={`/employee-dashboard/profile/${user._id}`}
          className={({ isActive }) => 
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
            ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
          }
        >
          <FaChalkboardTeacher className="text-lg" />
          <span>My profile</span>
        </NavLink>

        <NavLink 
          to={`/employee-dashboard/leaves/${user._id}`}
          className={({ isActive }) => 
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
            ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
          }
        >
          <FaUsers className="text-lg" />
          <span>Leaves</span>
        </NavLink>

        <NavLink 
          to="/employee-dashboard/Tasks"
          className={({ isActive }) => 
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
            ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
          }
        >
          <FaBuilding className="text-lg" />
          <span>Tasks</span>
        </NavLink>
        
        

        <NavLink 
          to="/employee-dashboard/settings"
          className={({ isActive }) => 
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
            ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
          }
        >
          <FaCogs className="text-lg" />
          <span>Settings</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar; 