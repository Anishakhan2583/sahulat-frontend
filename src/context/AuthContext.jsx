import { createContext, useContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import api from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('sahulat_token') || '');
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    try {
      const { data } = await api.get('/notifications');
      setNotifications(data);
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
      try {
        const { data } = await api.get('/auth/me');
        setUser(data);
        await fetchNotifications();
      } catch (err) {
        logout();
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, [token]);

  // Socket.IO + 10s Polling fallback for Vercel serverless deployments
  useEffect(() => {
    if (!token || !user) return;

    const newSocket = io('https://sahulat-platform-rosy.vercel.app', {
      auth: { token },
    });

    newSocket.on('notification', (notif) => {
      setNotifications((prev) => [notif, ...prev]);
    });

    setSocket(newSocket);

    const interval = setInterval(fetchNotifications, 10000);

    return () => {
      newSocket.disconnect();
      clearInterval(interval);
    };
  }, [token, user]);

   const login = (userData, jwtToken) => {
    localStorage.setItem('sahulat_token', jwtToken);
    api.defaults.headers.common['Authorization'] = `Bearer ${jwtToken}`;
    setToken(jwtToken);
    setUser(userData);
  };


  const logout = () => {
    localStorage.removeItem('sahulat_token');
    setToken('');
    setUser(null);
    setNotifications([]);
    if (socket) socket.disconnect();
  };

  const markAllRead = async () => {
    await api.patch('/notifications/mark-read');
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        token,
        loading,
        socket,
        login,
        logout,
        notifications,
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
