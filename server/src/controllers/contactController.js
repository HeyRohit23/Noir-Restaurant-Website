import Contact from '../models/Contact.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

// POST /api/contact  (public)
export const createContact = asyncHandler(async (req, res) => {
  const message = await Contact.create(req.body);
  res.status(201).json({ message: 'Message received', contact: message });
});

// GET /api/contact  (admin)
export const getContacts = asyncHandler(async (req, res) => {
  const messages = await Contact.find().sort({ createdAt: -1 });
  res.json(messages);
});
