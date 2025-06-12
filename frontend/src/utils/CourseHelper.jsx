import axios from 'axios';

const base = 'http://localhost:3100/api/courses';

export const fetchCourses = () =>
  axios.get(base, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
       .then(res => res.data.courses);

export const fetchCourseById = id =>
  axios.get(`${base}/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
       .then(res => res.data.course);

export const createCourse = data =>
  axios.post(`${base}/add`, data, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
       .then(res => res.data.course);

export const updateCourse = (id, data) =>
  axios.put(`${base}/${id}`, data, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
       .then(res => res.data.course);

export const deleteCourse = id =>
  axios.delete(`${base}/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
