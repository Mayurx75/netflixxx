/**
 * Authentication utility functions
 * Using localStorage for demo purposes
 */

const STORAGE_KEY = 'netflixx_user';

/**
 * Sign up a new user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {boolean} Success status
 */
export const signUp = (email, password) => {
  try {
    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem('netflixx_users') || '[]');
    const userExists = existingUsers.find(user => user.email === email);

    if (userExists) {
      return { success: false, message: 'User already exists' };
    }

    // Add new user
    const newUser = { email, password };
    existingUsers.push(newUser);
    localStorage.setItem('netflixx_users', JSON.stringify(existingUsers));

    // Set current user
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ email, isLoggedIn: true }));

    return { success: true, message: 'Sign up successful' };
  } catch (error) {
    return { success: false, message: 'Sign up failed' };
  }
};

/**
 * Login user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {object} Login result
 */
export const login = (email, password) => {
  try {
    const users = JSON.parse(localStorage.getItem('netflixx_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return { success: false, message: 'Invalid email or password' };
    }

    // Set current user
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ email, isLoggedIn: true }));

    return { success: true, message: 'Login successful' };
  } catch (error) {
    return { success: false, message: 'Login failed' };
  }
};

/**
 * Logout user
 */
export const logout = () => {
  localStorage.removeItem(STORAGE_KEY);
};

/**
 * Check if user is logged in
 * @returns {boolean} Login status
 */
export const isLoggedIn = () => {
  try {
    const user = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return user && user.isLoggedIn === true;
  } catch (error) {
    return false;
  }
};

/**
 * Get current user
 * @returns {object|null} Current user object
 */
export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  } catch (error) {
    return null;
  }
};
