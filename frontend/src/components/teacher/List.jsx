import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import DataTable from 'react-data-table-component';
import { TeacherButtons } from '../../utils/TeacherHelper';

const ListT = () => {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchTeachers = async () => {
            setLoading(true);
            try {
                const response = await axios.get('http://localhost:3100/api/teachers', {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                });

                if (response.data.success) {
                    const formattedTeachers = response.data.teachers.map((teacher, index) => ({
                        id: teacher._id,
                        sno: index + 1,
                        name: teacher.userId?.name || 'N/A',
                        teacherId: teacher.teacherId || 'N/A',
                        grade: teacher.grade || 'N/A',
                        specialite: teacher.specialite || 'N/A',
                        department: teacher.department?.dep_name || 'N/A',
                        profileImage: teacher.userId?.profileImage ? (
                            <img 
                                src={`http://localhost:3100/uploads/${teacher.userId.profileImage}`} 
                                alt="Profile" 
                                className='w-10 h-10 rounded-full'
                            />
                        ) : 'N/A',
                        action: <TeacherButtons id={teacher._id} />
                    }));
                    setTeachers(formattedTeachers);
                }
            } catch (error) {
                console.error("Error fetching teachers:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTeachers();
    }, []);

    const filteredTeachers = teachers.filter(teacher => 
        teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.grade.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.specialite.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.department.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const columns = [
      { name: '#', selector: row => row.sno, sortable: true, width: '50px' },
      { name: 'Photo', selector: row => row.profileImage, width: '70px' },
      { name: 'Nom', selector: row => row.name, sortable: true },
      { name: 'Grade', selector: row => row.grade, sortable: true },
      { name: 'Spécialité', selector: row => row.specialite, sortable: true },
      { name: 'Département', selector: row => row.department, sortable: true },
      { name: 'Actions', selector: row => row.action, width: '200px' }
  ];
  

    return (
        <div className='p-6'>
            <div className='flex justify-between items-center mb-4'>
                <input
                    type="text"
                    placeholder="Rechercher des enseignants..."
                    className='px-4 py-2 border rounded-md'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Link
                    to="/admin-dashboard/teachers/add"
                    className='px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700'
                >
                    Ajouter un Enseignant
                </Link>
            </div>
            
            <div className='bg-white rounded-lg shadow overflow-hidden'>
                <DataTable
                    title="Liste des Enseignants"
                    columns={columns}
                    data={filteredTeachers}
                    progressPending={loading}
                    pagination
                    highlightOnHover
                    responsive
                />
            </div>
        </div>
    );
};

export default ListT;