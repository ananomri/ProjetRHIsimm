
import express from 'express';
import { 
    getCourses, getCourse, addCourse, 
    updateCourse, deleteCourse 
} from '../controllers/courseController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/',       authMiddleware, getCourses);
router.post('/add',   authMiddleware, addCourse);
router.get('/:id',    authMiddleware, getCourse);
router.put('/:id',    authMiddleware, updateCourse);
router.delete('/:id', authMiddleware, deleteCourse);

export default router;
