/**
 * Authentication API functions
 */

import { apiRequest, setToken, setRefreshToken, clearTokens, getToken } from './api';

/**
 * Login user with email and password
 * @param {string} email 
 * @param {string} password 
 * @returns {Promise<object>} - Auth response with user and tokens
 */
export async function login(email, password) {
  const response = await apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  // Store tokens
  if (response.access_token) {
    setToken(response.access_token);
  }
  if (response.refresh_token) {
    setRefreshToken(response.refresh_token);
  }

  return response;
}

/**
 * Register a new user
 * @param {string} email 
 * @param {string} password 
 * @param {string} name 
 * @returns {Promise<object>} - Auth response with user and tokens
 */
export async function signup(email, password, name) {
  const response = await apiRequest('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  });

  // Auto-login after signup if tokens are returned
  if (response.access_token) {
    setToken(response.access_token);
  }
  if (response.refresh_token) {
    setRefreshToken(response.refresh_token);
  }

  return response;
}

/**
 * Logout the current user
 * @returns {Promise<object>}
 */
export async function logout() {
  try {
    await apiRequest('/api/auth/logout', {
      method: 'POST',
    });
  } finally {
    // Always clear tokens, even if the request fails
    clearTokens();
  }
}

/**
 * Get the current authenticated user
 * @returns {Promise<object>} - User data
 */
export async function getCurrentUser() {
  return apiRequest('/api/auth/me', {
    method: 'GET',
  });
}

/**
 * Check if user is authenticated (has a token)
 * @returns {boolean}
 */
export function isAuthenticated() {
  return !!getToken();
}
