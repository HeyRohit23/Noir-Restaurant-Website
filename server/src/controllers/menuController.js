import MenuItem from '../models/MenuItem.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

// GET /api/menu?category=&search=&featured=
export const getMenu = asyncHandler(async (req, res) => {
  const { category, search, featured } = req.query;
  const filter = {};
  if (category && category !== 'All') filter.category = category;
  if (featured === 'true') filter.featured = true;
  if (search) filter.name = { $regex: search, $options: 'i' };

  const items = await MenuItem.find(filter).sort({ createdAt: -1 });
  res.json(items);
});

// POST /api/menu  (admin)
export const createMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.create(req.body);
  res.status(201).json(item);
});

// PUT /api/menu/:id  (admin)
export const updateMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) {
    res.status(404);
    throw new Error('Menu item not found');
  }
  res.json(item);
});

// DELETE /api/menu/:id  (admin)
export const deleteMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findByIdAndDelete(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error('Menu item not found');
  }
  res.json({ message: 'Menu item removed' });
});
