import { Router } from 'express';
import {
  getMenu,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from '../controllers/menuController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.route('/').get(getMenu).post(protect, createMenuItem);
router.route('/:id').put(protect, updateMenuItem).delete(protect, deleteMenuItem);

export default router;
