import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchDepartments } from '../../utils/TeacherHelper';
import {
  createCourse,
  fetchCourseById,
  updateCourse
} from '../../utils/CourseHelper';

export default function CourseForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
  
    const [departments, setDepartments] = useState([]);
    const [form, setForm] = useState({
      name: '',
      code: '',
      department: '',
      description: '',
      duration: ''
    });
  
    useEffect(() => {
      fetchDepartments().then(setDepartments);
      if (isEdit) {
        fetchCourseById(id).then(c => {
          setForm({
            name: c.name,
            code: c.code,
            department: c.department._id,
            description: c.description,
            duration: c.duration
          });
        });
      }
    }, []);
  
    const handleChange = e => {
      const { name, value } = e.target;
      setForm(f => ({ ...f, [name]: value }));
    };
  
    const handleSubmit = async e => {
      e.preventDefault();
      if (isEdit) await updateCourse(id, form);
      else await createCourse(form);
      navigate('/teacher-dashboard/courses');
    };
  
    return (
      <div className="max-w-4xl mx-auto mt-10 bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6">
          {isEdit ? 'Modifier le cours' : 'Ajouter un cours'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Course Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Nom du cours</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-1 w-full p-2 border border-gray-300 rounded-lg"
                required
              />
            </div>
            {/* Course Code */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Code</label>
              <input
                type="text"
                name="code"
                value={form.code}
                onChange={handleChange}
                className="mt-1 w-full p-2 border border-gray-300 rounded-lg"
                required
              />
            </div>
            {/* Department */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Département</label>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                className="mt-1 w-full p-2 border border-gray-300 rounded-lg"
                required
              >
                <option value="">Sélectionner un département</option>
                {departments.map(d => (
                  <option key={d._id} value={d._id}>
                    {d.dep_name}
                  </option>
                ))}
              </select>
            </div>
            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Durée</label>
              <input
                type="text"
                name="duration"
                value={form.duration}
                onChange={handleChange}
                placeholder="Ex: 12 semaines"
                className="mt-1 w-full p-2 border border-gray-300 rounded-lg"
                required
              />
            </div>
          </div>
  
          {/* Description spans full width */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              className="mt-1 w-full p-2 border border-gray-300 rounded-lg"
              required
            ></textarea>
          </div>
  
          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg shadow"
            >
              {isEdit ? 'Mettre à jour' : 'Créer le cours'}
            </button>
          </div>
        </form>
      </div>
    );
  }