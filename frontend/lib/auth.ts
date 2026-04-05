import { useEffect, useState } from 'react';

// ─── Helpers (usable outside the hook too) ────────────────────────────────────

export const getToken = (): string | null => {
  return localStorage.getItem('token');
};

export const isTokenValid = (): boolean => {
  const token = getToken();
  if (!token) return false;

  try {
    // JWT is 3 base64 parts: header.payload.signature
    const payload = JSON.parse(atob(token.split('.')[1]));
    const now = Math.floor(Date.now() / 1000);
    return payload.exp && payload.exp > now;
  } catch {
    // malformed token
    return false;
  }
};

export const clearToken = (): void => {
  localStorage.removeItem('token');
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useAuth = () => {
  // null = still checking, true/false = resolved
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    setIsAuthenticated(isTokenValid());
  }, []);

  const logout = () => {
    clearToken();
    window.location.href = '/login';
  };

  return { isAuthenticated, logout, isLoading: isAuthenticated === null };
};