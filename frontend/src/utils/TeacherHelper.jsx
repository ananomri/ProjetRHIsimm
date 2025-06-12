// utils/teacherHelper.js
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// Fetch teachers
export const fetchTeachers   = () => axios.get('http://localhost:3100/api/teachers', { headers:{ Authorization:`Bearer ${localStorage.getItem('token')}` } })
                                        .then(res => res.data.teachers);

// Delete teacher by ID
export const deleteTeacherById = id =>
  axios.delete(`http://localhost:3100/api/teachers/${id}`, { headers:{ Authorization:`Bearer ${localStorage.getItem('token')}` } })
       .then(res => res.data);

// Fetch departments and courses
export const fetchDepartments = async () => {
  try {
    const response = await axios.get('http://localhost:3100/api/department', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    return response.data.departments || [];
  } catch (error) {
    console.error('Error fetching departments:', error);
    return [];
  }
};

export const fetchCourses = async () => {
  try {
    const response = await axios.get('http://localhost:3100/api/course', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    return response.data.courses || [];
  } catch (error) {
    console.error('Error fetching courses:', error);
    return [];
  }
};

// Columns for teacher table
export const teacherColumns = [
  { name: '#', selector: (row) => row.sno, width: '70px' },
  { name: 'Photo', selector: (row) => row.profileImage, width: '100px' },
  { name: 'Nom', selector: (row) => row.name, sortable: true },
  { name: 'Matricule', selector: (row) => row.teacherId, sortable: true },
  { name: 'Grade', selector: (row) => row.grade, sortable: true },
  { name: 'Spécialité', selector: (row) => row.specialite, sortable: true },
  { name: 'Département', selector: (row) => row.department, sortable: true },
  { name: 'Actions', selector: (row) => row.action, width: '150px' },
];

// TeacherButtons Component
export const TeacherButtons = ({ id }) => {
  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this teacher?')) return;
    try {
      await deleteTeacherById(id);
      // After deletion, go back to the teachers list
      navigate('/admin-dashboard/teachers');
    } catch (err) {
      console.error('Failed to delete teacher:', err);
      alert('Error deleting teacher. Please try again.');
    }
  };

  const navigate = useNavigate();

  return (
    <div className="flex space-x-2">
      <button
        onClick={() => navigate(`/admin-dashboard/teachers/edit/${id}`)}
        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Edit
      </button>
      <button
        onClick={() => navigate(`/admin-dashboard/teachers/${id}`)}
        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
      >
        View
      </button>
      <button
        onClick={handleDelete}
        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Delete
      </button>
    </div>
  );
};
