import api from './api';

export const roomService = {
    async getAll(params) {
        const response = await api.get('/rooms', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/rooms/${id}`);
        return response.data;
    },

    async create(data) {
        const response = await api.post('/rooms', data);
        return response.data;
    },

    async update(id, data) {
        const response = await api.put(`/rooms/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await api.delete(`/rooms/${id}`);
        return response.data;
    },

    async getByHostel(hostelId, params) {
        const response = await api.get(`/rooms/hostel/${hostelId}`, { params });
        return response.data;
    },

    async getAvailable(params) {
        const response = await api.get('/rooms/available', { params });
        return response.data;
    },

    async allocate(data) {
        const response = await api.post('/rooms/allocate', data);
        return response.data;
    },

    async deallocate(id) {
        const response = await api.post(`/rooms/${id}/deallocate`);
        return response.data;
    },

    async getBeds(id) {
        const response = await api.get(`/rooms/${id}/beds`);
        return response.data;
    },

    async assignBed(data) {
        const response = await api.post('/rooms/assign-bed', data);
        return response.data;
    },
};

export default roomService;