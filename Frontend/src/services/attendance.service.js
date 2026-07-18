import api from './api';

export const attendanceService = {
    async getAll(params) {
        const response = await api.get('/attendance', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/attendance/${id}`);
        return response.data;
    },

    async mark(data) {
        const response = await api.post('/attendance/mark', data);
        return response.data;
    },

    async markQR(data) {
        const response = await api.post('/attendance/qr', data);
        return response.data;
    },

    async markBiometric(data) {
        const response = await api.post('/attendance/biometric', data);
        return response.data;
    },

    async getByStudent(studentId, params) {
        const response = await api.get(`/attendance/student/${studentId}`, { params });
        return response.data;
    },

    async getByDate(date, params) {
        const response = await api.get('/attendance/date', { params, date });
        return response.data;
    },

    async update(id, data) {
        const response = await api.put(`/attendance/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await api.delete(`/attendance/${id}`);
        return response.data;
    },

    async generateReport(params) {
        const response = await api.get('/attendance/report', { params });
        return response.data;
    },

    async exportReport(params) {
        const response = await api.get('/attendance/export', {
            params,
            responseType: 'blob',
        });
        return response.data;
    },

    async getSummary(params) {
        const response = await api.get('/attendance/summary', { params });
        return response.data;
    },
};

export default attendanceService;