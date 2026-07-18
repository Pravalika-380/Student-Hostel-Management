import api from './api';

export const leaveService = {
    async getAll(params) {
        const response = await api.get('/leaves', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/leaves/${id}`);
        return response.data;
    },

    async create(data) {
        const response = await api.post('/leaves', data);
        return response.data;
    },

    async update(id, data) {
        const response = await api.put(`/leaves/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await api.delete(`/leaves/${id}`);
        return response.data;
    },

    async getByStudent(studentId, params) {
        const response = await api.get(`/leaves/student/${studentId}`, { params });
        return response.data;
    },

    async approve(id, data) {
        const response = await api.post(`/leaves/${id}/approve`, data);
        return response.data;
    },

    async reject(id, data) {
        const response = await api.post(`/leaves/${id}/reject`, data);
        return response.data;
    },

    async cancel(id) {
        const response = await api.post(`/leaves/${id}/cancel`);
        return response.data;
    },

    async getPending() {
        const response = await api.get('/leaves/pending');
        return response.data;
    },

    async getCalendar(params) {
        const response = await api.get('/leaves/calendar', { params });
        return response.data;
    },

    async getStats(params) {
        const response = await api.get('/leaves/stats', { params });
        return response.data;
    },
};

export default leaveService;