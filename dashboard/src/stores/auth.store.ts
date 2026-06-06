import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

const AUTH_SERVICE_URL = import.meta.env.VITE_AUTH_SERVICE_URL || 'http://localhost:3000/api';

function decodeJwt(token: string): { sub: string; email: string; role: string } | null {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload;
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'));
  const userEmail = ref<string | null>(localStorage.getItem('userEmail'));
  const userId = ref<string | null>(localStorage.getItem('userId'));
  const userRole = ref<string | null>(localStorage.getItem('userRole'));

  const isAuthenticated = computed(() => !!token.value);
  const isAdmin = computed(() => userRole.value === 'ADMIN');

  function _applyToken(t: string) {
    token.value = t;
    const payload = decodeJwt(t);
    if (payload) {
      userId.value = payload.sub;
      userEmail.value = payload.email;
      userRole.value = payload.role;
      localStorage.setItem('userId', payload.sub);
      localStorage.setItem('userRole', payload.role);
    }
    localStorage.setItem('token', t);
    localStorage.setItem('userEmail', userEmail.value || '');
  }

  async function login(email: string, password: string) {
    const res = await fetch(`${AUTH_SERVICE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error('Invalid credentials');
    const data = await res.json();
    _applyToken(data.access_token);
  }

  async function register(email: string, password: string) {
    const res = await fetch(`${AUTH_SERVICE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Registration failed');
    }
    const data = await res.json();
    _applyToken(data.access_token);
  }

  function logout() {
    token.value = null;
    userEmail.value = null;
    userId.value = null;
    userRole.value = null;
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userId');
    localStorage.removeItem('userRole');
  }

  return { token, userEmail, userId, userRole, isAuthenticated, isAdmin, login, register, logout };
});
