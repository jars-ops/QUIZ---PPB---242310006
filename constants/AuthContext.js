// ============================================
// AuthContext.js — Authentication State Management
// ============================================

import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

const AUTH_TOKEN_KEY = 'jk_auth_token';
const AUTH_USER_KEY = 'jk_user';

// Valid credentials
const VALID_USERNAME = 'fajar';
const VALID_PASSWORD = 'jr141125';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check existing auth on mount
  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
      const userData = await AsyncStorage.getItem(AUTH_USER_KEY);
      if (token && userData) {
        setUser(JSON.parse(userData));
        setIsLoggedIn(true);
      }
    } catch (error) {
      console.log('Auth check error:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function login(username, password) {
    if (!username.trim() || !password.trim()) {
      return { success: false, message: 'Mohon isi username dan password' };
    }

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      const token = 'jk_token_' + Date.now();
      const userData = {
        username: username,
        name: 'Fajar',
        loginTime: new Date().toISOString(),
      };

      try {
        await AsyncStorage.setItem(AUTH_TOKEN_KEY, token);
        await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(userData));
        setUser(userData);
        setIsLoggedIn(true);
        return { success: true, message: 'Login berhasil!' };
      } catch (error) {
        return { success: false, message: 'Gagal menyimpan data login' };
      }
    }

    return { success: false, message: 'Username atau password salah!' };
  }

  async function logout() {
    try {
      await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
      await AsyncStorage.removeItem(AUTH_USER_KEY);
      setUser(null);
      setIsLoggedIn(false);
    } catch (error) {
      console.log('Logout error:', error);
    }
  }

  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 11) return 'Selamat Pagi';
    if (hour < 15) return 'Selamat Siang';
    if (hour < 18) return 'Selamat Sore';
    return 'Selamat Malam';
  }

  return (
    <AuthContext.Provider value={{
      user,
      isLoggedIn,
      isLoading,
      login,
      logout,
      getGreeting,
    }}>
      {children}
    </AuthContext.Provider>
  );
}
