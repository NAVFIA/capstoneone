// src/utils/auth.js
export const login = (email, password) => {
  // Mock authentication - in real app, this would call an API
  const users = JSON.parse(localStorage.getItem('triptune_users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    const authData = { id: user.id, name: user.name, email: user.email };
    localStorage.setItem('triptune_auth', JSON.stringify(authData));
    return { success: true, user: authData };
  }

  return { success: false, error: 'Invalid credentials' };
};

export const signup = (name, email, password) => {
  // Mock signup - in real app, this would call an API
  const users = JSON.parse(localStorage.getItem('triptune_users') || '[]');

  if (users.find(u => u.email === email)) {
    return { success: false, error: 'User already exists' };
  }

  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password,
  };

  users.push(newUser);
  localStorage.setItem('triptune_users', JSON.stringify(users));

  const authData = { id: newUser.id, name: newUser.name, email: newUser.email };
  localStorage.setItem('triptune_auth', JSON.stringify(authData));

  return { success: true, user: authData };
};

export const logout = () => {
  localStorage.removeItem('triptune_auth');
};

export const getCurrentUser = () => {
  const authData = localStorage.getItem('triptune_auth');
  return authData ? JSON.parse(authData) : null;
};

export const isAuthenticated = () => {
  return !!getCurrentUser();
};