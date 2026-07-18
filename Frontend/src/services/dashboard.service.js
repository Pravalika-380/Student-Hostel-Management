import api from './api';

export const dashboardService = {
    async getStats() {
        const response = await api.get('/dashboard/stats');
        return response.data;
    },

    async getChartData() {
        const response = await api.get('/dashboard/charts');
        return response.data;
    },

    async getRecentActivities() {
        const response = await api.get('/dashboard/activities');
        return response.data;
    },

    async getStudentDashboard(studentId) {
        const response = await api.get(`/dashboard/student/${studentId}`);
        return response.data;
    },

    async getWardenDashboard(wardenId) {
        const response = await api.get(`/dashboard/warden/${wardenId}`);
        return response.data;
    },
};