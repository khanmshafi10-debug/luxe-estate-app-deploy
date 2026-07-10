'use client';
import { useState, useEffect, useCallback } from 'react';

const ADMIN_KEY = 'luxe_admin_token';
const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || '';
const apiUrl = (path) => `${API_BASE}${path}`;

/* Shared helper: the admin token (or null) for authorised fetches */
export function getAdminToken() {
  try { return localStorage.getItem(ADMIN_KEY); } catch { return null; }
}

/* Authorised fetch — automatically attaches the admin bearer token */
export function adminFetch(url, options = {}) {
  const token = getAdminToken();
  const resolvedUrl = url.startsWith('/') ? apiUrl(url) : url;
  return fetch(resolvedUrl, {
    ...options,
    headers: {
      ...(options.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}

/**
 * useAdmin — tracks whether the current visitor is signed in as admin.
 * Verifies the stored token against the server on mount.
 */
export function useAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const token = getAdminToken();
    if (!token) { setChecking(false); return; }

    fetch(apiUrl('/api/admin/verify'), { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => setIsAdmin(r.ok))
      .catch(() => setIsAdmin(false))
      .finally(() => setChecking(false));
  }, []);

  /* Save a freshly-issued token and flip to admin mode */
  const loginAdmin = useCallback((token) => {
    try { localStorage.setItem(ADMIN_KEY, token); } catch {}
    setIsAdmin(true);
  }, []);

  const logoutAdmin = useCallback(() => {
    try { localStorage.removeItem(ADMIN_KEY); } catch {}
    setIsAdmin(false);
  }, []);

  if (!mounted) return { isAdmin: false, checking: true, loginAdmin, logoutAdmin };
  return { isAdmin, checking, loginAdmin, logoutAdmin };
}
