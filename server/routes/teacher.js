// routes/teacher.js
import express from 'express';
import {
  addTeacher, getTeachers, getTeacher,
  updateTeacher, deleteTeacher, upload
} from '../controllers/teacherController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/',       authMiddleware, getTeachers);
router.post('/add',   authMiddleware, upload.single('profileImage'), addTeacher);
router.get('/:id',    authMiddleware, getTeacher);
router.put('/:id',    authMiddleware, upload.single('profileImage'), updateTeacher);
router.delete('/:id', authMiddleware, deleteTeacher);

export default router;
