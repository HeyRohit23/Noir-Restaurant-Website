import { Router } from 'express';
import { createContact, getContacts } from '../controllers/contactController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.route('/').post(createContact).get(protect, getContacts);

export default router;
