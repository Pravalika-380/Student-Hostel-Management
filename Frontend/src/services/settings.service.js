import api from './api';

export const settingsService = {
    async getAll() {
        const response = await api.get('/settings');
        return response.data;
    },

    async update(data) {
        const response = await api.put('/settings', data);
        return response.data;
    },

    async getByKey(key) {
        const response = await api.get(`/settings/${key}`);
        return response.data;
    },

    async updateByKey(key, value) {
        const response = await api.put(`/settings/${key}`, { value });
        return response.data;
    },

    async getEmailSettings() {
        const response = await api.get('/settings/email');
        return response.data;
    },

    async updateEmailSettings(data) {
        const response = await api.put('/settings/email', data);
        return response.data;
    },

    async getSecuritySettings() {
        const response = await api.get('/settings/security');
        return response.data;
    },

    async updateSecuritySettings(data) {
        const response = await api.put('/settings/security', data);
        return response.data;
    },

    async getThemeSettings() {
        const response = await api.get('/settings/theme');
        return response.data;
    },

    async updateThemeSettings(data) {
        const response = await api.put('/settings/theme', data);
        return response.data;
    },

    async getNotificationSettings() {
        const response = await api.get('/settings/notifications');
        return response.data;
    },

    async updateNotificationSettings(data) {
        const response = await api.put('/settings/notifications', data);
        return response.data;
    },

    async getStorageSettings() {
        const response = await api.get('/settings/storage');
        return response.data;
    },

    async updateStorageSettings(data) {
        const response = await api.put('/settings/storage', data);
        return response.data;
    },

    async getPaymentSettings() {
        const response = await api.get('/settings/payment');
        return response.data;
    },

    async updatePaymentSettings(data) {
        const response = await api.put('/settings/payment', data);
        return response.data;
    },

    async testConnection(type) {
        const response = await api.post(`/settings/test/${type}`);
        return response.data;
    },

    async getAuditLog(params) {
        const response = await api.get('/settings/audit-log', { params });
        return response.data;
    },
};

export default settingsService;
