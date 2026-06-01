/**
 * LUXE ESTATE — Standalone Node.js + Express + MongoDB Server
 * Run: node server.js
 * Requires MongoDB running on localhost:27017
 */

require('dotenv').config({ path: '.env.local' });

const express    = require('express');
const cors       = require('cors');
const mongoose   = require('mongoose');
const bcrypt     = require('bcryptjs');
const jwt        = require('jsonwebtoken');
const path       = require('path');
const fs         = require('fs');
const crypto     = require('crypto');
const multer     = require('multer');
const { sendWelcomeEmail, sendEnquiryNotification, sendPasswordResetEmail, sendPasswordChangedEmail, verifyMailer } = require('./lib/mailer');

const app  = express();
/* Render/Heroku provide PORT; locally we use SERVER_PORT or 4000 */
const PORT = process.env.PORT || process.env.SERVER_PORT || 4000;
const MONGO_URI  = process.env.MONGODB_URI  || 'mongodb://127.0.0.1:27017/luxe-estate';
const JWT_SECRET = process.env.JWT_SECRET   || 'luxe-estate-ultra-secure-jwt-secret-2026';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'uhsweb10';
/* Public URL of THIS backend (set on Render) so uploaded images get absolute links */
const PUBLIC_BACKEND_URL = (process.env.PUBLIC_BACKEND_URL || '').replace(/\/$/, '');
/* Allowed browser origins for CORS (comma-separated). Always includes localhost. */
const CLIENT_ORIGINS = [
  'http://localhost:3000', 'http://127.0.0.1:3000',
  ...(process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',').map(s => s.trim()).filter(Boolean) : []),
];

/* ── Image upload (saved into /public/pic, served by Next at /pic/...) ── */
const UPLOAD_DIR = path.join(__dirname, 'public', 'pic');
try { fs.mkdirSync(UPLOAD_DIR, { recursive: true }); } catch {}
const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
    filename: (_req, file, cb) => {
      const ext  = (path.extname(file.originalname) || '.jpg').toLowerCase();
      const safe = 'prop-' + Date.now() + '-' + Math.round(Math.random() * 1e6) + ext;
      cb(null, safe);
    },
  }),
  limits: { fileSize: 8 * 1024 * 1024 }, // 8 MB
  fileFilter: (_req, file, cb) => {
    if (/^image\/(jpe?g|png|webp|gif|avif)$/.test(file.mimetype)) cb(null, true);
    else cb(new Error('Only image files are allowed'));
  },
});

/* ══════════════════════════════════════════════════════════
   MIDDLEWARE
══════════════════════════════════════════════════════════ */
app.use(cors({
  origin: (origin, cb) => {
    // allow same-origin/no-origin (curl, server-to-server) and any whitelisted origin
    if (!origin || CLIENT_ORIGINS.includes(origin)) return cb(null, true);
    return cb(null, false);
  },
  credentials: true,
}));
app.use(express.json({ limit: '2mb' }));
/* Serve uploaded property images (so they load when frontend is on a different host) */
app.use('/pic', express.static(path.join(__dirname, 'public', 'pic')));

/* ══════════════════════════════════════════════════════════
   MONGOOSE MODELS
══════════════════════════════════════════════════════════ */

/* ── User ── */
const userSchema = new mongoose.Schema({
  firstName:  { type: String, required: true, trim: true },
  lastName:   { type: String, default: '' },
  email:      { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:   { type: String, required: true },
  phone:      { type: String, default: '' },
  nationality:{ type: String, default: '' },
  tier:       { type: String, enum: ['elite','signature','founding'], default: 'elite' },
  isVerified: { type: Boolean, default: false },
  savedProperties: [String],
  resetTokenHash:    { type: String, default: '', select: false },
  resetTokenExpires: { type: Date,   default: null, select: false },
  createdAt:  { type: Date, default: Date.now },
});
userSchema.pre('save', async function() {
  if (!this.isModified('password') || this.$skipPasswordHash) return;
  this.password = await bcrypt.hash(this.password, 12);
});
const User = mongoose.models.User || mongoose.model('User', userSchema);

/* ── Enquiry (Contact Form) ── */
const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', new mongoose.Schema({
  firstName:  { type: String, required: true },
  lastName:   { type: String, default: '' },
  email:      { type: String, required: true, lowercase: true },
  phone:      { type: String, default: '' },
  interests:  { type: [String], default: [] },
  message:    { type: String, default: '' },
  ndaAgreed:  { type: Boolean, default: false },
  status:     { type: String, enum: ['new','in-progress','resolved'], default: 'new' },
  createdAt:  { type: Date, default: Date.now },
}));

/* ── Concierge Request ── */
const ConciergeRequest = mongoose.models.ConciergeRequest || mongoose.model('ConciergeRequest', new mongoose.Schema({
  name:      { type: String, required: true },
  phone:     { type: String, default: '' },
  email:     { type: String, default: '', lowercase: true },
  category:  { type: String, default: '' },
  urgency:   { type: String, default: 'Today' },
  message:   { type: String, required: true },
  status:    { type: String, enum: ['pending','assigned','completed'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
}));

/* ── Booking ── */
const Booking = mongoose.models.Booking || mongoose.model('Booking', new mongoose.Schema({
  experience: { type: String, required: true },
  name:       { type: String, required: true },
  email:      { type: String, required: true, lowercase: true },
  phone:      { type: String, default: '' },
  date:       { type: String, default: '' },
  guests:     { type: Number, default: 1 },
  notes:      { type: String, default: '' },
  status:     { type: String, enum: ['pending','confirmed','cancelled'], default: 'pending' },
  createdAt:  { type: Date, default: Date.now },
}));

/* ── Newsletter ── */
const Newsletter = mongoose.models.Newsletter || mongoose.model('Newsletter', new mongoose.Schema({
  email:        { type: String, required: true, unique: true, lowercase: true },
  active:       { type: Boolean, default: true },
  subscribedAt: { type: Date, default: Date.now },
}));

/* ── Investment Enquiry ── */
const InvestmentEnquiry = mongoose.models.InvestmentEnquiry || mongoose.model('InvestmentEnquiry', new mongoose.Schema({
  name:      { type: String, default: '' },
  email:     { type: String, required: true, lowercase: true },
  phone:     { type: String, default: '' },
  budget:    { type: String, default: '' },
  markets:   { type: [String], default: [] },
  timeframe: { type: String, default: '' },
  notes:     { type: String, default: '' },
  listing:   { type: String, default: '' },
  status:    { type: String, enum: ['new','assigned','closed'], default: 'new' },
  createdAt: { type: Date, default: Date.now },
}));

/* ── Property ── */
const Property = mongoose.models.Property || mongoose.model('Property', new mongoose.Schema({
  slug:      { type: String, unique: true },
  title:     String,
  loc:       String,
  price:     Number,
  type:      String,
  img:       String,
  beds:      Number,
  baths:     Number,
  sqft:      Number,
  rating:    Number,
  tag:       String,
  desc:      String,
  planKey:   { type: String, default: '' }, // links to a floor-plan layout (p1..p12)
  featured:  { type: Boolean, default: false },
  available: { type: Boolean, default: true },
  amenities: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
}));

/* ══════════════════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════════════════ */
function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}
function verifyToken(token) {
  try { return jwt.verify(token, JWT_SECRET); } catch { return null; }
}
function getToken(req) {
  const h = req.headers.authorization;
  if (h && h.startsWith('Bearer ')) return h.slice(7);
  return null;
}
function ok(res, data, status = 200) { return res.status(status).json(data); }
function err(res, msg, status = 400) { return res.status(status).json({ error: msg }); }
function isEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
function slugify(s) {
  return String(s || '').toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || ('property-' + Date.now());
}

/* ── Admin auth ── */
function signAdminToken() {
  return jwt.sign({ admin: true }, JWT_SECRET, { expiresIn: '12h' });
}
function requireAdmin(req, res, next) {
  const token = getToken(req);
  const payload = token ? verifyToken(token) : null;
  if (!payload || payload.admin !== true) return err(res, 'Admin access required', 401);
  next();
}

/* ══════════════════════════════════════════════════════════
   AUTH ROUTES   /api/auth/*
══════════════════════════════════════════════════════════ */

/* POST /api/auth/signup */
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { firstName, lastName, email, password, phone, nationality, tier, origin } = req.body;

    if (!firstName?.trim())               return err(res, 'First name is required');
    if (!email || !isEmail(email))        return err(res, 'Valid email is required');
    if (!password || password.length < 8) return err(res, 'Password must be at least 8 characters');

    const cleanEmail = email.toLowerCase().trim();
    const exists = await User.findOne({ email: cleanEmail });
    if (exists) return err(res, 'An account with this email already exists', 409);

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = new User({
      firstName: firstName.trim(),
      lastName:  lastName?.trim()    || '',
      email:     cleanEmail,
      password:  hashedPassword,
      phone:     phone?.trim()       || '',
      nationality: nationality?.trim() || '',
      tier: ['elite','signature','founding'].includes(tier) ? tier : 'elite',
    });

    user.$skipPasswordHash = true;
    await user.save();

    /* Fire-and-forget welcome email — never blocks or fails signup.
       siteUrl = where the user actually signed up from, so email links work on any host/port. */
    const siteUrl = origin || req.headers.origin || process.env.SITE_URL;
    sendWelcomeEmail({ to: user.email, firstName: user.firstName, tier: user.tier, siteUrl })
      .catch(e => console.error('[welcome-email]', e.message));

    const token = signToken({ id: user._id.toString(), email: user.email });
    const safe  = user.toObject(); delete safe.password;
    return ok(res, { token, user: safe }, 201);
  } catch (e) {
    console.error('[signup ERROR]', e);
    return err(res, e.message || 'Server error', 500);
  }
});

/* POST /api/auth/login */
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email?.trim()) return err(res, 'Email is required');
    if (!password)      return err(res, 'Password is required');

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) return err(res, 'Invalid email or password', 401);

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return err(res, 'Invalid email or password', 401);

    const token = signToken({ id: user._id.toString(), email: user.email });
    const safe  = user.toObject(); delete safe.password;
    return ok(res, { token, user: safe });
  } catch (e) {
    console.error('[login]', e.message);
    return err(res, 'Server error', 500);
  }
});

/* GET /api/auth/me */
app.get('/api/auth/me', async (req, res) => {
  try {
    const token = getToken(req);
    if (!token) return err(res, 'Not authenticated', 401);
    const payload = verifyToken(token);
    if (!payload) return err(res, 'Invalid or expired token', 401);
    const user = await User.findById(payload.id).select('-password');
    if (!user) return err(res, 'User not found', 404);
    return ok(res, { user });
  } catch (e) {
    return err(res, 'Server error', 500);
  }
});

/* POST /api/auth/logout */
app.post('/api/auth/logout', (_req, res) => ok(res, { success: true }));

/* POST /api/auth/forgot-password — email a secure reset link */
app.post('/api/auth/forgot-password', async (req, res) => {
  try {
    const { email, origin } = req.body || {};
    if (!email || !isEmail(email)) return err(res, 'Please enter a valid email address');

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    /* If the account exists, generate a one-hour token (store only its hash) and email the link. */
    if (user) {
      const rawToken = crypto.randomBytes(32).toString('hex');
      user.resetTokenHash    = crypto.createHash('sha256').update(rawToken).digest('hex');
      user.resetTokenExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
      user.$skipPasswordHash = true;
      await user.save();

      const base     = (origin || req.headers.origin || process.env.SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');
      const resetUrl = `${base}/reset-password?token=${rawToken}`;
      sendPasswordResetEmail({ to: user.email, firstName: user.firstName, resetUrl })
        .catch(e => console.error('[reset-email]', e.message));
    }

    /* Always respond the same way — never reveal whether an email is registered. */
    return ok(res, { success: true, message: 'If an account exists for that email, a reset link is on its way.' });
  } catch (e) {
    console.error('[forgot-password]', e.message);
    return err(res, 'Server error', 500);
  }
});

/* POST /api/auth/reset-password — verify token, set new password, confirm by email */
app.post('/api/auth/reset-password', async (req, res) => {
  try {
    const { token, password, origin } = req.body || {};
    if (!token)                            return err(res, 'Invalid or missing reset link');
    if (!password || password.length < 8)  return err(res, 'Password must be at least 8 characters');

    const hash = crypto.createHash('sha256').update(token).digest('hex');
    const user = await User.findOne({
      resetTokenHash:    hash,
      resetTokenExpires: { $gt: new Date() },
    }).select('+resetTokenHash +resetTokenExpires');

    if (!user) return err(res, 'This reset link is invalid or has expired. Please request a new one.', 400);

    user.password          = await bcrypt.hash(password, 12);
    user.resetTokenHash    = '';
    user.resetTokenExpires = null;
    user.$skipPasswordHash = true;
    await user.save();

    /* Security confirmation email */
    const base = (origin || req.headers.origin || process.env.SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');
    sendPasswordChangedEmail({ to: user.email, firstName: user.firstName, siteUrl: base })
      .catch(e => console.error('[pwd-changed-email]', e.message));

    /* Sign them straight in after a successful reset */
    const authToken = signToken({ id: user._id.toString(), email: user.email });
    const safe = user.toObject();
    delete safe.password; delete safe.resetTokenHash; delete safe.resetTokenExpires;
    return ok(res, { success: true, token: authToken, user: safe });
  } catch (e) {
    console.error('[reset-password]', e.message);
    return err(res, 'Server error', 500);
  }
});

/* ══════════════════════════════════════════════════════════
   ADMIN ROUTES   /api/admin/*   (password-gated)
══════════════════════════════════════════════════════════ */

/* POST /api/admin/login — exchange the admin password for an admin token */
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body || {};
  if (!password) return err(res, 'Password is required');
  if (password !== ADMIN_PASSWORD) return err(res, 'Incorrect admin password', 401);
  return ok(res, { token: signAdminToken(), admin: true });
});

/* GET /api/admin/verify — confirm a token still has admin rights */
app.get('/api/admin/verify', requireAdmin, (_req, res) => ok(res, { admin: true }));

/* POST /api/admin/upload — upload a property image (field name: "image") */
app.post('/api/admin/upload', requireAdmin, (req, res) => {
  upload.single('image')(req, res, (e) => {
    if (e) return err(res, e.message || 'Upload failed', 400);
    if (!req.file) return err(res, 'No image provided');
    /* Absolute URL in production (PUBLIC_BACKEND_URL set), relative locally */
    return ok(res, { url: PUBLIC_BACKEND_URL + '/pic/' + req.file.filename }, 201);
  });
});

/* GET /api/admin/overview — dashboard data (counts + recent submissions) */
app.get('/api/admin/overview', requireAdmin, async (_req, res) => {
  try {
    const [
      propertyCount, userCount, enquiryCount, bookingCount, conciergeCount, investmentCount, newsletterCount,
      enquiries, bookings, concierge, investment, users, newsletter,
    ] = await Promise.all([
      Property.countDocuments(), User.countDocuments(), Enquiry.countDocuments(),
      Booking.countDocuments(), ConciergeRequest.countDocuments(), InvestmentEnquiry.countDocuments(),
      Newsletter.countDocuments(),
      Enquiry.find().sort({ createdAt: -1 }).limit(20).lean(),
      Booking.find().sort({ createdAt: -1 }).limit(20).lean(),
      ConciergeRequest.find().sort({ createdAt: -1 }).limit(20).lean(),
      InvestmentEnquiry.find().sort({ createdAt: -1 }).limit(20).lean(),
      User.find().select('-password').sort({ createdAt: -1 }).limit(20).lean(),
      Newsletter.find().sort({ subscribedAt: -1 }).limit(20).lean(),
    ]);
    return ok(res, {
      counts: {
        properties: propertyCount, users: userCount, enquiries: enquiryCount,
        bookings: bookingCount, concierge: conciergeCount, investment: investmentCount,
        newsletter: newsletterCount,
      },
      enquiries, bookings, concierge, investment, users, newsletter,
    });
  } catch (e) {
    console.error('[admin/overview]', e.message);
    return err(res, 'Server error', 500);
  }
});

/* POST /api/properties — create a property (admin) */
app.post('/api/properties', requireAdmin, async (req, res) => {
  try {
    const b = req.body || {};
    if (!b.title?.trim()) return err(res, 'Title is required');

    let slug = b.slug?.trim() ? slugify(b.slug) : slugify(b.title);
    if (await Property.findOne({ slug })) slug = slug + '-' + Date.now().toString().slice(-5);

    const property = await Property.create({
      slug,
      title:     b.title.trim(),
      loc:       b.loc?.trim() || '',
      price:     Number(b.price)  || 0,
      type:      b.type?.trim() || 'Villa',
      img:       b.img?.trim()  || '/pic/1.jpg',
      beds:      Number(b.beds)  || 0,
      baths:     Number(b.baths) || 0,
      sqft:      Number(b.sqft)  || 0,
      rating:    Number(b.rating) || 5,
      tag:       b.tag?.trim()  || '',
      desc:      b.desc?.trim() || '',
      planKey:   b.planKey?.trim() || '',
      featured:  !!b.featured,
      available: b.available !== false,
      amenities: Array.isArray(b.amenities) ? b.amenities
               : (b.amenities ? String(b.amenities).split(',').map(s => s.trim()).filter(Boolean) : []),
    });
    return ok(res, { success: true, property }, 201);
  } catch (e) {
    console.error('[property create]', e.message);
    return err(res, e.message || 'Server error', 500);
  }
});

/* PUT /api/properties/:id — update a property (admin) */
app.put('/api/properties/:id', requireAdmin, async (req, res) => {
  try {
    const b = req.body || {};
    const update = {};
    if (b.title     !== undefined) update.title  = String(b.title).trim();
    if (b.loc       !== undefined) update.loc    = String(b.loc).trim();
    if (b.price     !== undefined) update.price  = Number(b.price)  || 0;
    if (b.type      !== undefined) update.type   = String(b.type).trim();
    if (b.img       !== undefined) update.img    = String(b.img).trim();
    if (b.beds      !== undefined) update.beds   = Number(b.beds)   || 0;
    if (b.baths     !== undefined) update.baths  = Number(b.baths)  || 0;
    if (b.sqft      !== undefined) update.sqft   = Number(b.sqft)   || 0;
    if (b.rating    !== undefined) update.rating = Number(b.rating) || 0;
    if (b.tag       !== undefined) update.tag    = String(b.tag).trim();
    if (b.desc      !== undefined) update.desc   = String(b.desc).trim();
    if (b.planKey   !== undefined) update.planKey = String(b.planKey).trim();
    if (b.featured  !== undefined) update.featured  = !!b.featured;
    if (b.available !== undefined) update.available = !!b.available;
    if (b.amenities !== undefined) {
      update.amenities = Array.isArray(b.amenities) ? b.amenities
        : String(b.amenities).split(',').map(s => s.trim()).filter(Boolean);
    }

    const property = await Property.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!property) return err(res, 'Property not found', 404);
    return ok(res, { success: true, property });
  } catch (e) {
    console.error('[property update]', e.message);
    return err(res, e.message || 'Server error', 500);
  }
});

/* DELETE /api/properties/:id — delete a property (admin) */
app.delete('/api/properties/:id', requireAdmin, async (req, res) => {
  try {
    const property = await Property.findByIdAndDelete(req.params.id);
    if (!property) return err(res, 'Property not found', 404);
    return ok(res, { success: true, id: req.params.id });
  } catch (e) {
    console.error('[property delete]', e.message);
    return err(res, 'Server error', 500);
  }
});

/* ══════════════════════════════════════════════════════════
   CONTACT   POST /api/contact
══════════════════════════════════════════════════════════ */
app.post('/api/contact', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, interests, message, ndaAgreed } = req.body;
    if (!firstName?.trim())        return err(res, 'First name is required');
    if (!email || !isEmail(email)) return err(res, 'Valid email is required');
    if (!ndaAgreed)                return err(res, 'Please confirm the confidentiality agreement');

    const enquiry = await Enquiry.create({
      firstName: firstName.trim(),
      lastName:  lastName?.trim() || '',
      email:     email.toLowerCase().trim(),
      phone:     phone?.trim() || '',
      interests: Array.isArray(interests) ? interests : [],
      message:   message?.trim() || '',
      ndaAgreed: !!ndaAgreed,
    });

    /* Notify admin inbox — fire-and-forget, never blocks the response */
    sendEnquiryNotification({
      kind: 'Contact Enquiry',
      replyTo: enquiry.email,
      fields: {
        Name:      `${enquiry.firstName} ${enquiry.lastName}`.trim(),
        Email:     enquiry.email,
        Phone:     enquiry.phone,
        Interests: enquiry.interests.join(', '),
        Message:   enquiry.message,
      },
    }).catch(e => console.error('[contact-notify]', e.message));

    return ok(res, { success: true, id: enquiry._id }, 201);
  } catch (e) {
    console.error('[contact]', e.message);
    return err(res, 'Server error', 500);
  }
});

/* ══════════════════════════════════════════════════════════
   CONCIERGE   POST /api/concierge
══════════════════════════════════════════════════════════ */
app.post('/api/concierge', async (req, res) => {
  try {
    const { name, phone, email, category, urgency, message } = req.body;
    if (!name?.trim())                      return err(res, 'Name is required');
    if (!phone?.trim() && !email?.trim())   return err(res, 'Phone or email is required');
    if (!message?.trim())                   return err(res, 'Please describe your request');

    const request = await ConciergeRequest.create({
      name: name.trim(), phone: phone?.trim() || '',
      email: email?.toLowerCase().trim() || '',
      category: category || '', urgency: urgency || 'Today',
      message: message.trim(),
    });

    sendEnquiryNotification({
      kind: 'Concierge Request',
      replyTo: request.email || undefined,
      fields: {
        Name:     request.name,
        Email:    request.email,
        Phone:    request.phone,
        Category: request.category,
        Urgency:  request.urgency,
        Message:  request.message,
      },
    }).catch(e => console.error('[concierge-notify]', e.message));

    return ok(res, { success: true, id: request._id }, 201);
  } catch (e) {
    console.error('[concierge]', e.message);
    return err(res, 'Server error', 500);
  }
});

/* ══════════════════════════════════════════════════════════
   NEWSLETTER   POST /api/newsletter
══════════════════════════════════════════════════════════ */
app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !isEmail(email)) return err(res, 'Valid email is required');

    const existing = await Newsletter.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      if (!existing.active) {
        existing.active = true;
        await existing.save();
        return ok(res, { success: true, message: 'Welcome back — you are re-subscribed.' });
      }
      return ok(res, { success: true, message: 'You are already subscribed.' });
    }
    const cleanEmail = email.toLowerCase().trim();
    await Newsletter.create({ email: cleanEmail });

    sendEnquiryNotification({
      kind: 'Newsletter Signup',
      replyTo: cleanEmail,
      fields: { Email: cleanEmail },
    }).catch(e => console.error('[newsletter-notify]', e.message));

    return ok(res, { success: true, message: 'Thank you — you are now on the private list.' }, 201);
  } catch (e) {
    console.error('[newsletter]', e.message);
    return err(res, 'Server error', 500);
  }
});

/* ══════════════════════════════════════════════════════════
   BOOKINGS   POST /api/bookings
══════════════════════════════════════════════════════════ */
app.post('/api/bookings', async (req, res) => {
  try {
    const { experience, name, email, phone, date, guests, notes } = req.body;
    if (!name?.trim())             return err(res, 'Name is required');
    if (!email || !isEmail(email)) return err(res, 'Valid email is required');
    if (!experience?.trim())       return err(res, 'Please select an experience');

    const booking = await Booking.create({
      experience: experience.trim(),
      name: name.trim(), email: email.toLowerCase().trim(),
      phone: phone?.trim() || '', date: date || '',
      guests: parseInt(guests) || 1, notes: notes?.trim() || '',
    });

    sendEnquiryNotification({
      kind: 'Experience Booking',
      replyTo: booking.email,
      fields: {
        Experience: booking.experience,
        Name:       booking.name,
        Email:      booking.email,
        Phone:      booking.phone,
        Date:       booking.date,
        Guests:     booking.guests,
        Notes:      booking.notes,
      },
    }).catch(e => console.error('[booking-notify]', e.message));

    return ok(res, { success: true, id: booking._id }, 201);
  } catch (e) {
    console.error('[bookings]', e.message);
    return err(res, 'Server error', 500);
  }
});

app.get('/api/bookings', async (_req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 }).limit(50);
    return ok(res, { bookings });
  } catch (e) {
    return err(res, 'Server error', 500);
  }
});

/* ══════════════════════════════════════════════════════════
   INVESTMENT   POST /api/investment
══════════════════════════════════════════════════════════ */
app.post('/api/investment', async (req, res) => {
  try {
    const { name, email, phone, budget, markets, timeframe, notes, listing } = req.body;
    if (!email || !isEmail(email)) return err(res, 'Valid email is required');

    const enquiry = await InvestmentEnquiry.create({
      name: name?.trim() || '', email: email.toLowerCase().trim(),
      phone: phone?.trim() || '', budget: budget || '',
      markets: Array.isArray(markets) ? markets : [],
      timeframe: timeframe || '', notes: notes?.trim() || '',
      listing: listing || '',
    });

    sendEnquiryNotification({
      kind: 'Investment Enquiry',
      replyTo: enquiry.email,
      fields: {
        Name:      enquiry.name,
        Email:     enquiry.email,
        Phone:     enquiry.phone,
        Budget:    enquiry.budget,
        Markets:   enquiry.markets.join(', '),
        Timeframe: enquiry.timeframe,
        Listing:   enquiry.listing,
        Notes:     enquiry.notes,
      },
    }).catch(e => console.error('[investment-notify]', e.message));

    return ok(res, { success: true, id: enquiry._id }, 201);
  } catch (e) {
    console.error('[investment]', e.message);
    return err(res, 'Server error', 500);
  }
});

/* ══════════════════════════════════════════════════════════
   PROPERTIES   GET /api/properties
══════════════════════════════════════════════════════════ */
app.get('/api/properties', async (req, res) => {
  try {
    const { type, minBeds, maxPrice, featured, sort } = req.query;
    const filter = { available: true };
    if (type)     filter.type = type;
    if (minBeds)  filter.beds = { $gte: parseInt(minBeds) };
    if (maxPrice) filter.price = { $lte: parseInt(maxPrice) };
    if (featured) filter.featured = true;

    const sortObj = sort === 'price-asc'  ? { price: 1 }
                  : sort === 'price-desc' ? { price: -1 }
                  : { rating: -1 };

    const properties = await Property.find(filter).sort(sortObj);
    return ok(res, { properties, total: properties.length });
  } catch (e) {
    console.error('[properties]', e.message);
    return err(res, 'Server error', 500);
  }
});

app.get('/api/properties/:slug', async (req, res) => {
  try {
    const property = await Property.findOne({ slug: req.params.slug });
    if (!property) return err(res, 'Property not found', 404);
    return ok(res, { property });
  } catch (e) {
    return err(res, 'Server error', 500);
  }
});

/* ══════════════════════════════════════════════════════════
   SEED   GET /api/seed
══════════════════════════════════════════════════════════ */
const SEED_PROPERTIES = [
  { slug:'the-glass-edge',       title:'The Glass Edge',          loc:'Amalfi Coast, Italy',          price:4500,  type:'Villa',            img:'/pic/1.jpg',                                                                       beds:5,  baths:6,  sqft:6200,  rating:4.98, tag:'Sea View',   featured:true,  desc:'A striking modern masterpiece suspended over the Tyrrhenian Sea.',         amenities:['Infinity Pool','Private Chef','Helipad','Wine Cellar'] },
  { slug:'nocturne-estate',      title:'Nocturne Estate',         loc:'Joshua Tree, California',       price:3200,  type:'Estate',           img:'/pic/2.jpg',                                                                       beds:4,  baths:4,  sqft:4800,  rating:4.95, tag:'Desert',     featured:true,  desc:'Minimalist concrete forms meet the vast desert sky.',                       amenities:['Heated Pool','Fire Pit','Stargazing Deck'] },
  { slug:'shadow-palm-mansion',  title:'Shadow Palm Mansion',     loc:'Bali, Indonesia',               price:2800,  type:'Mansion',          img:'/pic/3.jpg',                                                                       beds:6,  baths:7,  sqft:8400,  rating:4.99, tag:'Jungle',     featured:true,  desc:'Concealed within ancient jungle canopy above a private beach.',             amenities:['Private Beach','Jungle Spa','Yoga Pavilion'] },
  { slug:'the-obsidian-penthouse',title:'The Obsidian Penthouse', loc:'Manhattan, New York',           price:5500,  type:'Penthouse',        img:'/pic/Modern_luxury_penthouse_interior,_floor-to-ceiling_202605212229.jpeg',       beds:3,  baths:4,  sqft:3900,  rating:4.92, tag:'City',       featured:true,  desc:'Eighty stories above the city, wrapped in dark metal and glass.',           amenities:['Rooftop Pool','Private Elevator','Wine Vault'] },
  { slug:'ironwood-chalet',      title:'Ironwood Chalet',         loc:'Zermatt, Switzerland',          price:6000,  type:'Mountain Retreat', img:'/pic/5.jpg',                                                                       beds:7,  baths:8,  sqft:9100,  rating:5.0,  tag:'Ski-in/out', featured:true,  desc:'A commanding presence in the snow. Ski-in, ski-out perfection.',            amenities:['Ski-in/Ski-out','Indoor Pool','Sauna'] },
  { slug:'isla-umbra',           title:'Isla Umbra',              loc:'Exuma, Bahamas',                price:15000, type:'Private Island',   img:'/pic/Aerial_view_of_luxury_villa_202605212225.jpeg',                              beds:10, baths:12, sqft:14000, rating:4.97, tag:'Island',     featured:true,  desc:'An entire private island shrouded in exclusivity.',                         amenities:['Yacht Dock','Full Staff','Helipad','Private Beach'] },
  { slug:'versailles-sur-mer',   title:'Versailles Sur Mer',      loc:"Côte d'Azur, France",           price:9800,  type:'Villa',            img:'/pic/Luxury_real_estate_exterior_at_202605212227.jpeg',                           beds:8,  baths:9,  sqft:11200, rating:4.96, tag:'Riviera',    featured:false, desc:'Baroque grandeur meets contemporary luxury on the French Riviera.',          amenities:['Pool','Private Beach','Wine Cellar'] },
  { slug:'the-arctic-lodge',     title:'The Arctic Lodge',        loc:'Tromsø, Norway',                price:4200,  type:'Mountain Retreat', img:'/pic/back 7.jpeg',                                                                beds:5,  baths:5,  sqft:5800,  rating:4.93, tag:'Aurora',     featured:false, desc:'Watch the Northern Lights from your heated glass suite.',                   amenities:['Glass Suite','Heated Pool','Snowmobile'] },
  { slug:'miramare-palace',      title:'Miramare Palace',         loc:'Positano, Italy',               price:7500,  type:'Estate',           img:'/pic/Ultra-luxury_living_room_interior,_high_202605212226.jpeg',                  beds:9,  baths:10, sqft:12000, rating:4.98, tag:'Clifftop',   featured:false, desc:'A Renaissance palazzo above the most photographed coastline in the world.',  amenities:['Clifftop Pool','Private Boat Dock','Chef'] },
  { slug:'the-sakura-house',     title:'The Sakura House',        loc:'Kyoto, Japan',                  price:3800,  type:'Villa',            img:'/pic/back4.jpg',                                                                  beds:4,  baths:4,  sqft:4200,  rating:4.91, tag:'Zen',        featured:false, desc:'A masterwork of wabi-sabi philosophy — imperfect, serene, unforgettable.',  amenities:['Zen Garden','Onsen','Tea Pavilion'] },
  { slug:'patagonia-wild',       title:'Patagonia Wild',          loc:'Torres del Paine, Chile',        price:5200,  type:'Mountain Retreat', img:'/pic/4.jpg',                                                                      beds:6,  baths:6,  sqft:7200,  rating:4.94, tag:'Wild',       featured:false, desc:'An untamed landscape. An exquisite lodge. The edge of the world.',          amenities:['Hiking Trails','Hot Tub','Fly Fishing'] },
  { slug:'overwater-sanctum',    title:'Overwater Sanctum',       loc:'Bora Bora, French Polynesia',   price:8900,  type:'Villa',            img:'/pic/back 1.jpg',                                                                 beds:3,  baths:4,  sqft:3600,  rating:5.0,  tag:'Overwater',  featured:false, desc:"Rise each morning directly above the world's clearest lagoon.",             amenities:['Glass Floor','Private Lagoon Access','Infinity Pool'] },
];

/* Insert the showcase properties, tagging each with its floor-plan key (p1..p12) */
async function seedProperties() {
  const withPlanKeys = SEED_PROPERTIES.map((p, i) => ({ ...p, planKey: 'p' + (i + 1) }));
  await Property.deleteMany({});
  return Property.insertMany(withPlanKeys);
}

app.get('/api/seed', async (req, res) => {
  if (req.query.secret !== JWT_SECRET) return err(res, 'Forbidden', 403);
  try {
    const inserted = await seedProperties();
    return ok(res, { seeded: inserted.length, slugs: inserted.map(p => p.slug) });
  } catch (e) {
    console.error('[seed]', e.message);
    return err(res, 'Seed failed: ' + e.message, 500);
  }
});

/* ══════════════════════════════════════════════════════════
   HEALTH CHECK
══════════════════════════════════════════════════════════ */
app.get('/api/health', (_req, res) => {
  ok(res, {
    status: 'online',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    time: new Date().toISOString(),
  });
});

/* ══════════════════════════════════════════════════════════
   ERROR HANDLING — keep the server alive no matter what
══════════════════════════════════════════════════════════ */
// Malformed JSON body etc. → clean 400 instead of a crash (note: param is `error`, not `err`)
app.use((error, _req, res, _next) => {
  if (error && (error.type === 'entity.parse.failed' || error instanceof SyntaxError)) {
    return res.status(400).json({ error: 'Invalid JSON in request body' });
  }
  console.error('[unhandled route error]', error && error.message);
  return res.status(500).json({ error: 'Server error' });
});

process.on('unhandledRejection', (e) => console.error('[unhandledRejection]', e && e.message ? e.message : e));
process.on('uncaughtException',  (e) => console.error('[uncaughtException]',  e && e.message ? e.message : e));

/* ══════════════════════════════════════════════════════════
   START
══════════════════════════════════════════════════════════ */
mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('\n✅  MongoDB connected →', MONGO_URI);
    verifyMailer(); // checks Gmail SMTP credentials at startup (non-blocking)

    /* Auto-seed the property catalogue on first run so the site is never empty */
    try {
      const count = await Property.countDocuments();
      if (count === 0) {
        const inserted = await seedProperties();
        console.log('🌱  Seeded property catalogue →', inserted.length, 'properties');
      }
    } catch (e) {
      console.error('⚠️   Auto-seed skipped:', e.message);
    }

    app.listen(PORT, () => {
      console.log('🚀  Luxe Estate API running → http://localhost:' + PORT);
      console.log('');
      console.log('   Endpoints:');
      console.log('   POST  /api/auth/signup');
      console.log('   POST  /api/auth/login');
      console.log('   GET   /api/auth/me');
      console.log('   POST  /api/contact');
      console.log('   POST  /api/concierge');
      console.log('   POST  /api/newsletter');
      console.log('   POST  /api/bookings');
      console.log('   POST  /api/investment');
      console.log('   GET   /api/properties');
      console.log('   GET   /api/health');
      console.log('');
      console.log('   Seed DB:  GET /api/seed?secret=' + JWT_SECRET);
      console.log('');
    });
  })
  .catch((e) => {
    console.error('\n❌  MongoDB connection failed:', e.message);
    console.error('\n   Make sure MongoDB is running:');
    console.error('   Windows: net start MongoDB');
    console.error('   Or open: services.msc → start MongoDB');
    process.exit(1);
  });
