import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'luxe-estate-secret';

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}

export function getToken(request) {
  const auth = request.headers.get('authorization');
  if (auth?.startsWith('Bearer ')) return auth.slice(7);
  const cookie = request.cookies?.get?.('luxe_token');
  return cookie?.value || null;
}

export function jsonRes(data, status = 200) {
  return Response.json(data, { status });
}

export function errRes(message, status = 400) {
  return Response.json({ error: message }, { status });
}
