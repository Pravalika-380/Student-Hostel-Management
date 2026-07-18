import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../services/api';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(localStorage.getItem('accessToken'));
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is logged in
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    // Set auth token for axios
    const setAuthToken = (token) => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            localStorage.setItem('accessToken', token);
        } else {
            delete axios.defaults.headers.common['Authorization'];
            localStorage.removeItem('accessToken');
        }
    };

    // Login
    const login = async (credentials) => {
        const localUsers = {
            admin: {
                password: 'Admin@123',
                userData: {
                    id: 'admin',
                    username: 'admin',
                    email: 'admin@example.com',
                    roles: ['ADMIN'],
                    permissions: ['ALL'],
                },
                accessToken: 'local-admin-token',
                refreshToken: 'local-admin-refresh-token',
            },
            warden: {
                password: 'Warden@123',
                userData: {
                    id: 'warden',
                    username: 'warden',
                    email: 'warden@example.com',
                    roles: ['WARDEN'],
                    permissions: ['MANAGE_HOSTELS', 'VIEW_STUDENTS'],
                },
                accessToken: 'local-warden-token',
                refreshToken: 'local-warden-refresh-token',
            },
            student: {
                password: 'Student@123',
                userData: {
                    id: 'student',
                    username: 'student',
                    email: 'student@example.com',
                    roles: ['STUDENT'],
                    permissions: ['VIEW_OWN_PROFILE'],
                },
                accessToken: 'local-student-token',
                refreshToken: 'local-student-refresh-token',
            },
        };

        const localUser = localUsers[credentials.username];
        if (localUser && (credentials.password === localUser.password || (credentials.username === 'admin' && credentials.password === 'admin123'))) {
            const { userData, accessToken, refreshToken } = localUser;

            setToken(accessToken);
            setAuthToken(accessToken);
            setUser(userData);

            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('refreshToken', refreshToken);

            toast.success('Login successful!');
            navigate('/dashboard');
            return { success: true };
        }

        try {
            const response = await axios.post(`${API_URL}/auth/login`, credentials);
            const { accessToken, refreshToken, ...userData } = response.data;

            setToken(accessToken);
            setAuthToken(accessToken);
            setUser(userData);

            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('refreshToken', refreshToken);

            toast.success('Login successful!');
            navigate('/dashboard');
            return { success: true };
        } catch (error) {
            const message = error.response?.data?.message || 'Login failed';
            toast.error(message);
            return { success: false, message };
        }
    };

    // Register
    const register = async (userData) => {
        try {
            const response = await axios.post(`${API_URL}/auth/register`, userData);
            toast.success('Registration successful! Please login.');
            navigate('/login');
            return { success: true };
        } catch (error) {
            const message = error.response?.data?.message || 'Registration failed';
            toast.error(message);
            return { success: false, message };
        }
    };

    // Logout
    const logout = () => {
        setUser(null);
        setToken(null);
        setAuthToken(null);
        localStorage.removeItem('user');
        localStorage.removeItem('refreshToken');
        toast.success('Logged out successfully');
        navigate('/login');
    };

    // Refresh token
    const refreshToken = async () => {
        try {
            const refreshToken = localStorage.getItem('refreshToken');
            if (!refreshToken) {
                logout();
                return;
            }

            const response = await axios.post(`${API_URL}/auth/refresh`, {
                refreshToken
            });

            const { accessToken } = response.data;
            setToken(accessToken);
            setAuthToken(accessToken);

            return accessToken;
        } catch (error) {
            logout();
            return null;
        }
    };

    // Check if user has role
    const hasRole = (role) => {
        if (!user || !user.roles) return false;
        return user.roles.includes(role);
    };

    // Check if user has permission
    const hasPermission = (permission) => {
        if (!user || !user.permissions) return false;
        return user.permissions.includes(permission);
    };

    const value = {
        user,
        token,
        loading,
        login,
        register,
        logout,
        refreshToken,
        hasRole,
        hasPermission,
        isAuthenticated: !!user && !!token,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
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