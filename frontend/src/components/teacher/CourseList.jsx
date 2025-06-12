import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { fetchCourses, deleteCourse } from '../../utils/CourseHelper';

export default function CourseList(){
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(()=>{
    setLoading(true);
    fetchCourses()
      .then(data => setCourses(data))
      .finally(() => setLoading(false));
  },[]);

  const handleDelete = async id => {
    if (!window.confirm('Delete this course?')) return;
    await deleteCourse(id);
    setCourses(courses.filter(c => c._id !== id));
  };

  const columns = [
    { name: 'Code',     selector: c => c.code,    sortable: true },
    { name: 'Name',     selector: c => c.name,    sortable: true },
    { name: 'Dept.',    selector: c => c.department.dep_name },
    { name: 'Duration', selector: c => c.duration },
    {
        name: 'Actions',
        cell: c => (
          <div className="flex space-x-2">
            <Link
              to={`edit/${c._id}`}
              className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow-sm"
            >
              Edit
            </Link>
            <button
              onClick={() => handleDelete(c._id)}
              className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-sm"
            >
              Delete
            </button>
          </div>
        ),
        width: '200px'
      }
    ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Courses</h2>
        <Link
          to="add"
          className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg shadow"
        >
          Add a Course
        </Link>
      </div>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <DataTable
          columns={columns}
          data={courses}
          progressPending={loading}
          pagination
          highlightOnHover
          responsive
        />
      </div>
    </div>
  );
}
