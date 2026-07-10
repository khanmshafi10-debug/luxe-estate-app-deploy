'use client';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { apiUrl } from '../lib/api';

export function useAuth() {
  const [user, setUser]         = useState(null);
  const [loading, setLoading]   = useState(true);
  const [mounted, setMounted]   = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);

    let token;
    try {
      token = localStorage.getItem('luxe_token');
    } catch {
      setLoading(false);
      return;
    }

    if (!token) {
      setLoading(false);
      return;
    }

    fetch(apiUrl('/api/auth/me'), {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (data?.user) {
          setUser(data.user);
        } else {
          try { localStorage.removeItem('luxe_token'); } catch {}
        }
      })
      .catch(() => {
        try { localStorage.removeItem('luxe_token'); } catch {}
      })
      .finally(() => setLoading(false));
  }, []);

  const logout = useCallback(async () => {
    try { localStorage.removeItem('luxe_token'); } catch {}
    setUser(null);
    try { await fetch(apiUrl('/api/auth/logout'), { method: 'POST' }); } catch {}
    router.push('/');
  }, [router]);

  // mounted=false means we're on the server — return safe defaults
  if (!mounted) {
    return { user: null, loading: true, logout: () => {}, isLoggedIn: false };
  }

  return { user, loading, logout, isLoggedIn: !!user };
}
