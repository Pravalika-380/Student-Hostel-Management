import api from './api';

export const authService = {
    async login(credentials) {
        const response = await api.post('/auth/login', credentials);
        return response.data;
    },

    async register(userData) {
        const response = await api.post('/auth/register', userData);
        return response.data;
    },

    async logout() {
        const response = await api.post('/auth/logout');
        return response.data;
    },

    async refreshToken(refreshToken) {
        const response = await api.post('/auth/refresh', { refreshToken });
        return response.data;
    },

    async forgotPassword(email) {
        const response = await api.post('/auth/forgot-password', { email });
        return response.data;
    },

    async resetPassword(data) {
        const response = await api.post('/auth/reset-password', data);
        return response.data;
    },

    async verifyOtp(data) {
        const response = await api.post('/auth/verify-otp', data);
        return response.data;
    },

    async changePassword(data) {
        const response = await api.post('/auth/change-password', data);
        return response.data;
    },

    getCurrentUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    getAccessToken() {
        return localStorage.getItem('accessToken');
    },

    getRefreshToken() {
        return localStorage.getItem('refreshToken');
    },

    setTokens(accessToken, refreshToken) {
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
    },

    setUser(user) {
        localStorage.setItem('user', JSON.stringify(user));
    },

    clearTokens() {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
    },

    isAuthenticated() {
        return !!this.getAccessToken();
    },
};

export default authService;