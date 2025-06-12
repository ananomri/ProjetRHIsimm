import express from 'express';
import { addDepartment ,getDepartments,updateDepartment ,getDepartment,deleteDepartment} from '../controllers/departmentController.js';
import authMiddleware from '../middleware/authMiddleware.js'; // Import default export
const router = express.Router();
router.get('/',authMiddleware,getDepartments)
router.post('/add',authMiddleware,addDepartment)
router.get('/:id',authMiddleware,getDepartment)
router.put('/:id',authMiddleware,updateDepartment)
router.delete('/:id',authMiddleware,deleteDepartment)

export default router;