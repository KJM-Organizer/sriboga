import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../services/api';

const AUTH_STORAGE_KEY = 'sriboga_festival_user_v1';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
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

  const finishAuthSuccess = (apiUser) => {
    const dbUser = {
      id: apiUser.id,
      name: apiUser.name,
      email: apiUser.email,
      phone: apiUser.phone,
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

  const loginWithCredentials = async ({ email, password }) => {
    const res = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        password,
      }),
    });
    return finishAuthSuccess(res.user);
  };

  const registerAccount = async ({ name, email, phone, password }) => {
    const res = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        password,
      }),
    });
    return finishAuthSuccess(res.user);
  };

  const loginAsDemo = async () => {
    try {
      return await loginWithCredentials({
        email: 'nadya.pratama@email.com',
        password: 'password123',
      });
    } catch {
      return registerAccount({
        name: 'Nadya Pratama',
        email: 'nadya.pratama@email.com',
        phone: '081234567890',
        password: 'password123',
      });
    }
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
        loginWithCredentials,
        registerAccount,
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
