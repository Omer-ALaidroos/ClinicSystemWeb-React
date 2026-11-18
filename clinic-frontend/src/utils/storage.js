/**
 * Storage Utility Module
 * Manages JWT tokens, user data, and role extraction from localStorage.
 * Ported from the vanilla JS clinic project.
 */

import { STORAGE_KEYS } from '../constants/storage';
import { extractRoleFromToken, isTokenExpired } from './jwt';

// --- JWT Token ---

export function setToken(token) {
  if (!token) return;
  localStorage.setItem(STORAGE_KEYS.TOKEN, token);
  const role = extractRoleFromToken(token);
  if (role) {
    setUserRole(Array.isArray(role) ? role[0] : role);
  }
}

export function getToken() {
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
  if (!token) return null;
  if (isTokenExpired(token)) {
    clearAuth();
    return null;
  }
  return token;
}

export function removeToken() {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
}

// --- User Role ---

export function setUserRole(role) {
  if (!role) return;
  localStorage.setItem(
    STORAGE_KEYS.ROLE,
    typeof role === 'string' ? role : JSON.stringify(role)
  );
}

export function getUserRole() {
  const directRole = localStorage.getItem(STORAGE_KEYS.ROLE);
  if (directRole) return directRole;

  const token = getToken();
  if (token) {
    const roleFromToken = extractRoleFromToken(token);
    if (roleFromToken) {
      const normalized = Array.isArray(roleFromToken)
        ? roleFromToken[0]
        : roleFromToken;
      setUserRole(normalized);
      return normalized;
    }
  }
  return null;
}

export function removeUserRole() {
  localStorage.removeItem(STORAGE_KEYS.ROLE);
}

// --- User Details ---

export function setUser(user) {
  if (!user) return;
  try {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  } catch (e) {
    console.error('[Storage] Error serializing user:', e);
  }
}

export function getUser() {
  const data = localStorage.getItem(STORAGE_KEYS.USER);
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
}

export function removeUser() {
  localStorage.removeItem(STORAGE_KEYS.USER);
}

// --- Session Helpers ---

export function clearAuth() {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.ROLE);
  localStorage.removeItem(STORAGE_KEYS.USER);
}

export function isAuthenticated() {
  return getToken() !== null;
}
