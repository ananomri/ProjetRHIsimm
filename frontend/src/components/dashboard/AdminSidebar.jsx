import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FaBuilding, 
  FaTachometerAlt,
  FaUsers,
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaCogs ,
  FaRegCalendar,

} from 'react-icons/fa';
import { AiOutlineFileText } from 'react-icons/ai'
const AdminSidebar = () => {
  return (
    <div className="w-64 h-screen bg-gray-800 text-white p-4 fixed">
      {/* Header */}
      <div className="mb-6 p-4">
        <h3 className="bg-teal-600 h-12 flex items-center justify-center text-lg font-bold text-white rounded-lg shadow-md">
          <span className="mr-2">🏛</span>
          ISIMM Admin
        </h3>
      </div>

      {/* Navigation Links */}
      <div className="space-y-1">
        <NavLink 
          to="/admin-dashboard"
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
          to="/admin-dashboard/teachers"
          className={({ isActive }) => 
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
            ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
          }
        >
          <FaChalkboardTeacher className="text-lg" />
          <span>Teachers</span>
        </NavLink>

        <NavLink 
          to="/admin-dashboard/employees"
          className={({ isActive }) => 
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
            ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
          }
        >
          <FaUsers className="text-lg" />
          <span>Employee</span>
        </NavLink>

        <NavLink 
          to="/admin-dashboard/departments"
          className={({ isActive }) => 
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
            ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
          }
        >
          <FaBuilding className="text-lg" />
          <span>Departments</span>
        </NavLink>
        {/*<NavLink 
          to="/admin-dashboard/salary/add"
          className={({ isActive }) => 
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
            ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
          }
        >
          <FaCalendarAlt className="text-lg" />
          <span></span>
        </NavLink>*/}
        <NavLink 
          to="/admin-dashboard/leaves"
          className={({ isActive }) => 
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
            ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
          }
        >
          <FaCalendarAlt className="text-lg" />
          <span>Leave</span>
        </NavLink>
<NavLink 
          to={`/admin-dashboard/attendance/`}
          className={({ isActive }) => 
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
            ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
          }
        >
          <FaRegCalendar className="text-lg" />
          <span>Attendance</span>
        </NavLink>
        <NavLink 
          to={`/admin-dashboard/attendance-report/`}
          className={({ isActive }) => 
            `flex items-center gap-3 p-3 rounded-lg transition-colors 
            ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
          }
        >
          <AiOutlineFileText className="text-lg" />
          <span>Attendance Report</span>
        </NavLink>
        <NavLink 
          to="/admin-dashboard/settings"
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

export default AdminSidebar; 