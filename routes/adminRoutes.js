import express from 'express';
import * as adminController from '../controllers/adminController.js';
import { requireAuth, reqAdmin } from '../utils/bcrypt.js';

const router = express.Router();

// Admin actions
router.post('/users/:id/enable', requireAuth, reqAdmin, adminController.enableuser);
router.post('/users/:id/disable', requireAuth, reqAdmin, adminController.disableuser);

export default router;