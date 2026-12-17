import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, minlength: 3, maxlength: 80 },
  description: { type: String, required: true, trim: true, minlength: 10, maxlength: 700 },
  category: { type: String, required: true, enum: ['Electronics', 'Books', 'Accessories', 'ID & Cards', 'Clothing', 'Other'] },
  type: { type: String, required: true, enum: ['Lost', 'Found'] },
  location: { type: String, required: true, trim: true, maxlength: 100 },
  date: { type: Date, required: true },
  contactName: { type: String, required: true, trim: true, maxlength: 60 },
  contactEmail: { type: String, required: true, trim: true, lowercase: true, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  status: { type: String, enum: ['Open', 'Resolved'], default: 'Open' }
}, { timestamps: true });

itemSchema.index({ title: 'text', description: 'text', location: 'text' });
itemSchema.index({ status: 1, type: 1, category: 1, createdAt: -1 });
export default mongoose.model('Item', itemSchema);
