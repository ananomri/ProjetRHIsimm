import express from 'express';
import { login ,verify } from '../controllers/authController.js';
import authMiddleware from '../middleware/authMiddleware.js'; // Import default export 

const router = express.Router();

// Public route (no auth required)
router.post('/login', login);

// Protected route (requires auth)
router.get('/verify', authMiddleware, verify);

export default router;