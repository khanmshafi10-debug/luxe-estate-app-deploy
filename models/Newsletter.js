import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  email:       { type: String, required: true, unique: true, lowercase: true, trim: true },
  active:      { type: Boolean, default: true },
  subscribedAt:{ type: Date, default: Date.now },
});

export default mongoose.models.Newsletter || mongoose.model('Newsletter', schema);
