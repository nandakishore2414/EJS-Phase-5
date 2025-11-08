import express from 'express';
import * as userController from '../controllers/userController.js';
import { requireAuth, reqAdmin } from '../utils/bcrypt.js';

const router = express.Router();

//protected admin routes
router.get('/', requireAuth, reqAdmin, userController.showallusers);

export default router;