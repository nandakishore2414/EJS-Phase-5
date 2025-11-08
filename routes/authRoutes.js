import express from 'express';
import *as authController from '../controllers/authController.js'
import { requireAuth } from '../utils/bcrypt.js';

const router = express.Router();

//public routes
router.get('/register', authController.showregisterform);
router.post('/register', authController.register);
router.get('/login', authController.showloginform);
router.post('/login', authController.login);
router.get('/logout', authController.logout);

//protected routes
router.get('/dashboard', requireAuth, authController.showdashboard);

export default router;