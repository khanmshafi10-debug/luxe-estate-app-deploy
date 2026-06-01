import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name:      { type: String, trim: true, default: '' },
  email:     { type: String, required: true, lowercase: true },
  phone:     { type: String, default: '' },
  budget:    { type: String, default: '' },
  markets:   { type: [String], default: [] },
  timeframe: { type: String, default: '' },
  notes:     { type: String, default: '' },
  listing:   { type: String, default: '' },
  status:    { type: String, enum: ['new', 'assigned', 'closed'], default: 'new' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.InvestmentEnquiry || mongoose.model('InvestmentEnquiry', schema);
