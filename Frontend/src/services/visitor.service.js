import api from './api';

export const visitorService = {
    async getAll(params) {
        const response = await api.get('/visitors', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/visitors/${id}`);
        return response.data;
    },

    async create(data) {
        const response = await api.post('/visitors', data);
        return response.data;
    },

    async update(id, data) {
        const response = await api.put(`/visitors/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await api.delete(`/visitors/${id}`);
        return response.data;
    },

    async getByStudent(studentId, params) {
        const response = await api.get(`/visitors/student/${studentId}`, { params });
        return response.data;
    },

    async approve(id, data) {
        const response = await api.post(`/visitors/${id}/approve`, data);
        return response.data;
    },

    async reject(id, data) {
        const response = await api.post(`/visitors/${id}/reject`, data);
        return response.data;
    },

    async checkIn(id) {
        const response = await api.post(`/visitors/${id}/check-in`);
        return response.data;
    },

    async checkOut(id) {
        const response = await api.post(`/visitors/${id}/check-out`);
        return response.data;
    },

    async getPending() {
        const response = await api.get('/visitors/pending');
        return response.data;
    },

    async getPass(id) {
        const response = await api.get(`/visitors/${id}/pass`);
        return response.data;
    },

    async downloadPass(id) {
        const response = await api.get(`/visitors/${id}/pass/download`, {
            responseType: 'blob',
        });
        return response.data;
    },
};

export default visitorService;