import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  slug:     { type: String, unique: true },
  title:    { type: String, required: true },
  loc:      String,
  price:    Number,
  type:     String,
  img:      String,
  beds:     Number,
  baths:    Number,
  sqft:     Number,
  rating:   Number,
  tag:      String,
  desc:     String,
  featured: { type: Boolean, default: false },
  available:{ type: Boolean, default: true },
  amenities:{ type: [String], default: [] },
  createdAt:{ type: Date, default: Date.now },
});

export default mongoose.models.Property || mongoose.model('Property', schema);
