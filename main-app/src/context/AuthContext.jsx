// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Define valid users with their roles
  const validUsers = {
    admin: { username: 'admin', password: 'admin123', role: 'admin' },
    user: { username: 'user', password: 'user123', role: 'user' }
  };

  // Check for existing session on initial load
  useEffect(() => {
    const storedUser = localStorage.getItem('musicLibraryUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        // Verify the user exists in our valid users
        if (validUsers[parsedUser.username] && 
            validUsers[parsedUser.username].role === parsedUser.role) {
          setUser(parsedUser);
        } else {
          localStorage.removeItem('musicLibraryUser');
        }
      } catch (error) {
        console.error('Failed to parse user data:', error);
        localStorage.removeItem('musicLibraryUser');
      }
    }
    setLoading(false);
  }, []);

  // Login function
  const login = (username, password) => {
    const user = validUsers[username];
    
    if (user && user.password === password) {
      const userData = {
        username: user.username,
        role: user.role
      };
      setUser(userData);
      localStorage.setItem('musicLibraryUser', JSON.stringify(userData));
      return { success: true, role: user.role };
    }
    return { 
      success: false, 
      error: 'Invalid username or password' 
    };
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('musicLibraryUser');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;