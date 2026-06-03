import Reservation from '../models/Reservation.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

// POST /api/reservations  (public)
export const createReservation = asyncHandler(async (req, res) => {
  const reservation = await Reservation.create(req.body);
  res.status(201).json({
    message: 'Reservation received',
    reservation,
  });
});

// GET /api/reservations  (admin)
export const getReservations = asyncHandler(async (req, res) => {
  const reservations = await Reservation.find().sort({ createdAt: -1 });
  res.json(reservations);
});
