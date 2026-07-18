import api from './api';

export const maintenanceService = {
    async getAll(params) {
        const response = await api.get('/maintenance', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/maintenance/${id}`);
        return response.data;
    },

    async create(data) {
        const response = await api.post('/maintenance', data);
        return response.data;
    },

    async update(id, data) {
        const response = await api.put(`/maintenance/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await api.delete(`/maintenance/${id}`);
        return response.data;
    },

    async getByRoom(roomId, params) {
        const response = await api.get(`/maintenance/room/${roomId}`, { params });
        return response.data;
    },

    async getByHostel(hostelId, params) {
        const response = await api.get(`/maintenance/hostel/${hostelId}`, { params });
        return response.data;
    },

    async assign(id, data) {
        const response = await api.post(`/maintenance/${id}/assign`, data);
        return response.data;
    },

    async updateStatus(id, data) {
        const response = await api.patch(`/maintenance/${id}/status`, data);
        return response.data;
    },

    async startWork(id) {
        const response = await api.post(`/maintenance/${id}/start`);
        return response.data;
    },

    async completeWork(id, data) {
        const response = await api.post(`/maintenance/${id}/complete`, data);
        return response.data;
    },

    async getPending() {
        const response = await api.get('/maintenance/pending');
        return response.data;
    },

    async getStats(params) {
        const response = await api.get('/maintenance/stats', { params });
        return response.data;
    },
};

export default maintenanceService;