import mongoose from 'mongoose';
import Item from '../models/Item.js';

export async function getItems(req, res, next) {
  try {
    const { q, type, category, status = 'Open' } = req.query;
    const filter = {};
    if (status !== 'All') filter.status = status;
    if (type && type !== 'All') filter.type = type;
    if (category && category !== 'All') filter.category = category;
    if (q?.trim()) {
      const safe = q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { title: { $regex: safe, $options: 'i' } },
        { description: { $regex: safe, $options: 'i' } },
        { location: { $regex: safe, $options: 'i' } }
      ];
    }
    const items = await Item.find(filter).sort({ createdAt: -1 }).limit(100).lean();
    res.json({ count: items.length, items });
  } catch (error) { next(error); }
}

export async function createItem(req, res, next) {
  try {
    const item = await Item.create(req.body);
    res.status(201).json({ message: 'Listing created successfully', item });
  } catch (error) { next(error); }
}

export async function updateItem(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid item ID' });
    const allowed = ['title', 'description', 'category', 'type', 'location', 'date', 'contactName', 'contactEmail', 'status'];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const item = await Item.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Listing not found' });
    res.json({ message: 'Listing updated', item });
  } catch (error) { next(error); }
}

export async function deleteItem(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid item ID' });
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Listing not found' });
    res.json({ message: 'Listing deleted' });
  } catch (error) { next(error); }
}
