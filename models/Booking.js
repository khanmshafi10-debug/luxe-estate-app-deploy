import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  experience: { type: String, required: true },
  name:       { type: String, required: true, trim: true },
  email:      { type: String, required: true, lowercase: true },
  phone:      { type: String, default: '' },
  date:       { type: String, default: '' },
  guests:     { type: Number, default: 1 },
  notes:      { type: String, default: '' },
  status:     { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
  createdAt:  { type: Date, default: Date.now },
});

export default mongoose.models.Booking || mongoose.model('Booking', schema);
