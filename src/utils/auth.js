// Simple authentication utility using localStorage
// Note: This is basic security for learning. Use bcrypt on backend for production.

export const AuthUtils = {
  // Hash password (simple - for production use bcrypt on backend)
  hashPassword: (password) => {
    return btoa(password); // Base64 encode - NOT secure, just for demo
  },

  // Verify password
  verifyPassword: (password, hash) => {
    return btoa(password) === hash;
  },

  // Register user
  register: (email, password, name) => {
    const users = JSON.parse(localStorage.getItem('job_tracker_users') || '{}');

    if (users[email]) {
      return { success: false, error: 'Email already registered' };
    }

    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters' };
    }

    users[email] = {
      email,
      password: AuthUtils.hashPassword(password),
      name,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem('job_tracker_users', JSON.stringify(users));
    localStorage.setItem('job_tracker_current_user', JSON.stringify({ email, name }));

    return { success: true, user: { email, name } };
  },

  // Login user
  login: (email, password) => {
    const users = JSON.parse(localStorage.getItem('job_tracker_users') || '{}');

    if (!users[email]) {
      return { success: false, error: 'Email not found' };
    }

    if (!AuthUtils.verifyPassword(password, users[email].password)) {
      return { success: false, error: 'Incorrect password' };
    }

    localStorage.setItem('job_tracker_current_user', JSON.stringify({
      email,
      name: users[email].name,
    }));

    return { success: true, user: { email, name: users[email].name } };
  },

  // Get current user
  getCurrentUser: () => {
    const user = localStorage.getItem('job_tracker_current_user');
    return user ? JSON.parse(user) : null;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('job_tracker_current_user');
  },

  // Check if user is logged in
  isLoggedIn: () => {
    return !!localStorage.getItem('job_tracker_current_user');
  },
};
