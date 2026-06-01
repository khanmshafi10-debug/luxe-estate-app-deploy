import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName:  { type: String, trim: true, default: '' },
  email:     { type: String, required: true, trim: true, lowercase: true },
  phone:     { type: String, default: '' },
  interests: { type: [String], default: [] },
  message:   { type: String, default: '' },
  ndaAgreed: { type: Boolean, default: false },
  status:    { type: String, enum: ['new', 'in-progress', 'resolved'], default: 'new' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Enquiry || mongoose.model('Enquiry', schema);
