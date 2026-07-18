import api from './api';

export const complaintService = {
    async getAll(params) {
        const response = await api.get('/complaints', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/complaints/${id}`);
        return response.data;
    },

    async create(data) {
        const response = await api.post('/complaints', data);
        return response.data;
    },

    async update(id, data) {
        const response = await api.put(`/complaints/${id}`, data);
        return response.data;
    },

    async updateStatus(id, data) {
        const response = await api.patch(`/complaints/${id}/status`, data);
        return response.data;
    },

    async delete(id) {
        const response = await api.delete(`/complaints/${id}`);
        return response.data;
    },

    async getByStudent(studentId, params) {
        const response = await api.get(`/complaints/student/${studentId}`, { params });
        return response.data;
    },

    async assign(id, staffId) {
        const response = await api.post(`/complaints/${id}/assign`, { staffId });
        return response.data;
    },

    async resolve(id, data) {
        const response = await api.post(`/complaints/${id}/resolve`, data);
        return response.data;
    },

    async getStats(params) {
        const response = await api.get('/complaints/stats', { params });
        return response.data;
    },

    async uploadImage(id, file) {
        const formData = new FormData();
        formData.append('file', file);
        const response = await api.post(`/complaints/${id}/image`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },
};

export default complaintService;