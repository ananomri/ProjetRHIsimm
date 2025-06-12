// components/teacher/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FaChalkboardTeacher,
  FaTachometerAlt,
  FaUsers,
  FaBook,
  FaCogs
} from 'react-icons/fa';
import { useAuth } from '../../context/authContext';

const Sidebar = () => {
    const { user } = useAuth();

    return (
        <div className="w-64 h-screen bg-gray-800 text-white p-4 fixed">
            <div className="mb-6 p-4">
                <h3 className="bg-teal-600 h-12 flex items-center justify-center text-lg font-bold text-white rounded-lg shadow-md">
                    <span className="mr-2">📚</span>
                    ISIMM Teacher
                </h3>
            </div>

            <div className="space-y-1">
                <NavLink 
                    to="/teacher-dashboard"
                    className={({ isActive }) => 
                        `flex items-center gap-3 p-3 rounded-lg transition-colors
                        ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
                    }
                    end
                >
                    <FaTachometerAlt />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink 
                    to={`/teacher-dashboard/profile/${user._id}`}
                    className={({ isActive }) => 
                        `flex items-center gap-3 p-3 rounded-lg transition-colors
                        ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
                    }
                >
                    <FaChalkboardTeacher />
                    <span>My Profile</span>
                </NavLink>

                <NavLink 
                    to={`/teacher-dashboard/absences/${user._id}`}
                    className={({ isActive }) => 
                        `flex items-center gap-3 p-3 rounded-lg transition-colors
                        ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
                    }
                >
                    <FaUsers />
                    <span>Leave Requests</span>
                </NavLink>

                <NavLink 
                    to="/teacher-dashboard/courses"
                    className={({ isActive }) =>
                        `flex items-center gap-3 p-3 rounded-lg transition-colors
                        ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
                }
                >
                    <FaBook />
                    <span>Courses</span>
                </NavLink>

                <NavLink 
                    to="/teacher-dashboard/settings"
                    className={({ isActive }) => 
                        `flex items-center gap-3 p-3 rounded-lg transition-colors
                        ${isActive ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-gray-700 text-gray-300'}`
                    }
                >
                    <FaCogs />
                    <span>Settings</span>
                </NavLink>
            </div>
        </div>
    );
};

export default Sidebar;
