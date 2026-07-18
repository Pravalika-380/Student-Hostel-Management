import api from './api';

export const hostelService = {
    async getAll(params) {
        const response = await api.get('/hostels', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/hostels/${id}`);
        return response.data;
    },

    async create(data) {
        const response = await api.post('/hostels', data);
        return response.data;
    },

    async update(id, data) {
        const response = await api.put(`/hostels/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await api.delete(`/hostels/${id}`);
        return response.data;
    },

    async getAvailable() {
        const response = await api.get('/hostels/available');
        return response.data;
    },

    async getStats(id) {
        const response = await api.get(`/hostels/${id}/stats`);
        return response.data;
    },

    async getBlocks(id) {
        const response = await api.get(`/hostels/${id}/blocks`);
        return response.data;
    },

    async getRooms(id) {
        const response = await api.get(`/hostels/${id}/rooms`);
        return response.data;
    },

    async getWardens(id) {
        const response = await api.get(`/hostels/${id}/wardens`);
        return response.data;
    },

    async getStaff(id) {
        const response = await api.get(`/hostels/${id}/staff`);
        return response.data;
    },
};

export default hostelService;