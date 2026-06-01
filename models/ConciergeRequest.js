import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  phone:    { type: String, default: '' },
  email:    { type: String, default: '', lowercase: true },
  category: { type: String, default: '' },
  urgency:  { type: String, default: 'Today' },
  message:  { type: String, required: true },
  status:   { type: String, enum: ['pending', 'assigned', 'completed'], default: 'pending' },
  createdAt:{ type: Date, default: Date.now },
});

export default mongoose.models.ConciergeRequest || mongoose.model('ConciergeRequest', schema);
