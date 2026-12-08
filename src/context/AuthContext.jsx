import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('sahulat_token') || '');
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    try {
      const { data } = await api.get('/notifications');
      const list = Array.isArray(data) ? data : data?.notifications || [];
      setNotifications(list);
    } catch (err) {
      // Ignore silent polling errors
    }
  };

  useEffect(() => {
    const loadUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      if (user) {
        await fetchNotifications();
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get('/auth/me');
        setUser(data);
        await fetchNotifications();
      } catch (err) {
        if (err.response?.status === 401) {
          logout();
        }
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, [token]);

  // Live 10s notification polling (Vercel-compatible)
  useEffect(() => {
    if (!token || !user) return;
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, [token, user]);

  const login = (userData, jwtToken) => {
    localStorage.setItem('sahulat_token', jwtToken);
    api.defaults.headers.common['Authorization'] = `Bearer ${jwtToken}`;
    setUser(userData);
    setToken(jwtToken);
  };

  const logout = () => {
    localStorage.removeItem('sahulat_token');
    delete api.defaults.headers.common['Authorization'];
    setToken('');
    setUser(null);
    setNotifications([]);
  };

  const markAllRead = async () => {
    await api.patch('/notifications/mark-read');
    setNotifications((prev) =>
      Array.isArray(prev) ? prev.map((n) => ({ ...n, isRead: true })) : []
    );
  };

  const safeNotifications = Array.isArray(notifications) ? notifications : [];
  const unreadCount = safeNotifications.filter((n) => !n.isRead).length;

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        token,
        loading,
        socket: null,
        login,
        logout,
        notifications: safeNotifications,
        unreadCount,
        markAllRead,
        fetchNotifications,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
