import React, { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext();

export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const storedNotifications = localStorage.getItem('lms_notifications');
    if (storedNotifications) {
      setNotifications(JSON.parse(storedNotifications));
    } else {
        const dummyNotifications = [
            { id: 1, type: 'course', message: 'New lecture added to "Advanced React"', time: '2h ago', read: false },
            { id: 2, type: 'quiz', message: 'Your quiz for "Data Science" is graded', time: '1d ago', read: false },
            { id: 3, type: 'message', message: 'You have a new message from John Doe', time: '2d ago', read: true },
        ];
        setNotifications(dummyNotifications);
        localStorage.setItem('lms_notifications', JSON.stringify(dummyNotifications));
    }
  }, []);

  const addNotification = (notification) => {
    const newNotifications = [{ ...notification, id: Date.now(), time: 'Just now', read: false }, ...notifications];
    setNotifications(newNotifications);
    localStorage.setItem('lms_notifications', JSON.stringify(newNotifications));
  };

  const markAsRead = (id) => {
    const newNotifications = notifications.map(n => n.id === id ? { ...n, read: true } : n);
    setNotifications(newNotifications);
    localStorage.setItem('lms_notifications', JSON.stringify(newNotifications));
  };

  const markAllAsRead = () => {
    const newNotifications = notifications.map(n => ({...n, read: true}));
    setNotifications(newNotifications);
    localStorage.setItem('lms_notifications', JSON.stringify(newNotifications));
  };

  const clearAll = () => {
    setNotifications([]);
    localStorage.removeItem('lms_notifications');
  };

  const value = {
    notifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    clearAll,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};