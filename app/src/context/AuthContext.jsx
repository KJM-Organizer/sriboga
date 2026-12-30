import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../services/api';

const AUTH_STORAGE_KEY = 'sriboga_festival_user_v1';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      // Ignore legacy non-numeric demo IDs so user re-syncs cleanly with MySQL
      return parsed && typeof parsed.id === 'number' ? parsed : null;
    } catch {
      return null;
    }
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  const login = async (userData) => {
    const payload = {
      name: userData.name.trim(),
      email: userData.email.trim().toLowerCase(),
      phone: userData.phone.trim(),
    };

    const res = await apiRequest('/auth/quick-access', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    const dbUser = {
      id: res.user.id,
      name: res.user.name,
      email: res.user.email,
      phone: res.user.phone,
      loggedInAt: new Date().toISOString(),
    };

    setUser(dbUser);
    setAuthModalOpen(false);
    if (typeof pendingAction === 'function') {
      const fn = pendingAction;
      setPendingAction(null);
      fn(dbUser);
    }
    return dbUser;
  };

  const loginAsDemo = async () => {
    return login({
      name: 'Nadya Pratama',
      email: 'nadya.pratama@email.com',
      phone: '081234567890',
    });
  };

  const logout = () => {
    setUser(null);
  };

  const requireAuth = (onAuthenticated) => {
    if (user) {
      if (typeof onAuthenticated === 'function') onAuthenticated(user);
      return true;
    }
    setPendingAction(() => onAuthenticated);
    setAuthModalOpen(true);
    return false;
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
    setPendingAction(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        authModalOpen,
        openAuthModal: () => setAuthModalOpen(true),
        closeAuthModal,
        requireAuth,
        login,
        loginAsDemo,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
