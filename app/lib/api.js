'use client';

const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || '';

export function apiUrl(path) {
  return path.startsWith('http') ? path : `${API_BASE}${path}`;
}