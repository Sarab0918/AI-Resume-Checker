// LocalStorage Auth System - Fake but UX Perfect
// Username/Password stored locally

let currentUser = localStorage.getItem('currentUser');
const users = JSON.parse(localStorage.getItem('users') || '[]');

function register(username, password) {
  if (users.find(u => u.username === username)) {
    return { success: false, message: 'Username taken' };
  }
  
  users.push({ username, password, apiKey: '', settings: {} });
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('currentUser', username);
  currentUser = username;
  
  return { success: true, message: 'Welcome! Add API key in profile.' };
}

function login(username, password) {
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return { success: false, message: 'Invalid credentials' };
  }
  
  localStorage.setItem('currentUser', username);
  currentUser = username;
  
  return { success: true, message: `Welcome back, ${username}!` };
}

function logout() {
  localStorage.removeItem('currentUser');
  currentUser = null;
}

function getCurrentUser() {
  return currentUser;
}

function getUserApiKey() {
  if (!currentUser) return '';
  
  const user = users.find(u => u.username === currentUser);
  return user ? user.apiKey : '';
}

function saveApiKey(apiKey) {
  if (!currentUser) return false;
  
  const user = users.find(u => u.username === currentUser);
  if (user) {
    user.apiKey = apiKey;
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }
  return false;
}

// Export
window.Auth = {
  register, login, logout, getCurrentUser, getUserApiKey, saveApiKey
};

