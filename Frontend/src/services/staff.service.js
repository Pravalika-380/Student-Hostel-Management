import api from './api';

export const staffService = {
    async getAll(params) {
        const response = await api.get('/staff', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/staff/${id}`);
        return response.data;
    },

    async create(data) {
        const response = await api.post('/staff', data);
        return response.data;
    },

    async update(id, data) {
        const response = await api.put(`/staff/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await api.delete(`/staff/${id}`);
        return response.data;
    },
};

export default staffService;
