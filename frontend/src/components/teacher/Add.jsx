import React, { useState, useEffect } from 'react';
import { fetchDepartments } from '../../utils/TeacherHelper';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Add = () => {
    const navigate = useNavigate();
    const [departments, setDepartments] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        teacherId: '',
        dob: '',
        gender: '',
        grade: '',
        anciennete: 0,
        specialite: '',
        department: '',
        password: '',
        degrees: []
    });

    useEffect(() => {
        const getDepartments = async () => {
            const depts = await fetchDepartments();
            setDepartments(depts);
        };
        getDepartments();
    }, []);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "profileImage") {
            setFormData(prev => ({ ...prev, [name]: files[0] }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formDataObj = new FormData();
        
        // Append all fields
        formDataObj.append('name', formData.name);
        formDataObj.append('email', formData.email);
        formDataObj.append('teacherId', formData.teacherId);
        formDataObj.append('dob', formData.dob);
        formDataObj.append('gender', formData.gender);
        formDataObj.append('grade', formData.grade);
        formDataObj.append('anciennete', formData.anciennete); // Changed to match backend
        formDataObj.append('specialite', formData.specialite); // Changed to match backend
        formDataObj.append('department', formData.department);
        formDataObj.append('password', formData.password);
        
        // Handle array fields properly
        formData.degrees.forEach(degree => {
            formDataObj.append('diplomes', degree); // Changed to match backend
        });
        
        // Handle file upload
        if (formData.profileImage) {
            formDataObj.append('profileImage', formData.profileImage);
        }
    
        try {
            const response = await axios.post("http://localhost:3100/api/teachers/add", formDataObj, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
    
            if (response.data.success) {
                navigate('/admin-dashboard/teachers');
            }
        } catch (error) {
            alert(error.response?.data?.error || "Error while adding teacher");
            console.error(error);
        }
    };

    return (
        <div className='max-w-4xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md'>
            <h2 className='text-2xl font-bold mb-6'>Add Teacher</h2>
            <form onSubmit={handleSubmit}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    {/* Name */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>

                    {/* Teacher ID */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Teacher ID
                        </label>
                        <input
                            type="text"
                            name="teacherId"
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>

                    {/* Date of Birth */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Date of Birth
                        </label>
                        <input
                            type="date"
                            name="dob"
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>

                    {/* Gender */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Gender
                        </label>
                        <select
                            name="gender"
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        >
                            <option value="">Select</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                    </div>

                    {/* Academic Rank */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Academic Rank
                        </label>
                        <select
                            name="grade"
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        >
                            <option value="">Select</option>
                            <option value="Assistant">Assistant</option>
                            <option value="Senior Assistant">Senior Assistant</option>
                            <option value="Associate Professor">Associate Professor</option>
                            <option value="Professor">Professor</option>
                            <option value="Emeritus Professor">Emeritus Professor</option>
                        </select>
                    </div>

                    {/* anciennete */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            anciennete (years)
                        </label>
                        <input
                            type="number"
                            name="anciennete"
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            min="0"
                        />
                    </div>

                    {/* specialite */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            specialite
                        </label>
                        <input
                            type="text"
                            name="specialite"
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>

                    {/* Department */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Department
                        </label>
                        <select
                            name="department"
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        >
                            <option value="">Select</option>
                            {departments.map(dept => (
                                <option key={dept._id} value={dept._id}>{dept.dep_name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Password */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            onChange={handleChange}
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                            required
                        />
                    </div>

                    {/* Profile Image */}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>
                            Profile Image
                        </label>
                        <input
                            type="file"
                            name="profileImage"
                            onChange={handleChange}
                            accept="image/*"
                            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                        />
                    </div>

                    <div className='md:col-span-2'>
                        <button
                            type="submit"
                            className='w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded'
                        >
                            Add Teacher
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Add;