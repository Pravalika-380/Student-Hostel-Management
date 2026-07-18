import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { io } from 'socket.io-client';

export const useNotification = () => {
    const [socket, setSocket] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        const newSocket = io(process.env.REACT_APP_WS_URL || 'ws://localhost:8080/ws');
        setSocket(newSocket);

        newSocket.on('notification', (data) => {
            setNotifications(prev => [data, ...prev]);
            setUnreadCount(prev => prev + 1);
            toast.info(data.message);
        });

        return () => {
            newSocket.close();
        };
    }, []);

    const markAsRead = useCallback((id) => {
        setNotifications(prev =>
            prev.map(notif =>
                notif.id === id ? { ...notif, read: true } : notif
            )
        );
        setUnreadCount(prev => Math.max(0, prev - 1));
    }, []);

    const markAllAsRead = useCallback(() => {
        setNotifications(prev =>
            prev.map(notif => ({ ...notif, read: true }))
        );
        setUnreadCount(0);
    }, []);

    const sendNotification = useCallback((data) => {
        if (socket) {
            socket.emit('notification', data);
        }
    }, [socket]);

    return {
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        sendNotification,
    };
};

export default useNotification;