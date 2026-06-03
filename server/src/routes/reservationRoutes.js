import { Router } from 'express';
import { createReservation, getReservations } from '../controllers/reservationController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.route('/').post(createReservation).get(protect, getReservations);

export default router;
