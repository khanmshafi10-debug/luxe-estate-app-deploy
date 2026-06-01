import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const schema = new mongoose.Schema({
  firstName:  { type: String, required: true, trim: true },
  lastName:   { type: String, trim: true, default: '' },
  email:      { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:   { type: String, required: true, minlength: 8 },
  phone:      { type: String, default: '' },
  nationality:{ type: String, default: '' },
  tier:       { type: String, enum: ['elite', 'signature', 'founding'], default: 'elite' },
  isVerified: { type: Boolean, default: false },
  savedProperties: [String],
  createdAt:  { type: Date, default: Date.now },
});

schema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

schema.methods.checkPassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

schema.methods.toSafe = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export default mongoose.models.User || mongoose.model('User', schema);
