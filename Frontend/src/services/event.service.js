import api from './api';

export const eventService = {
    async getAll(params) {
        const response = await api.get('/events', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/events/${id}`);
        return response.data;
    },

    async create(data) {
        const response = await api.post('/events', data);
        return response.data;
    },

    async update(id, data) {
        const response = await api.put(`/events/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await api.delete(`/events/${id}`);
        return response.data;
    },

    async getUpcoming(params) {
        const response = await api.get('/events/upcoming', { params });
        return response.data;
    },

    async getByHostel(hostelId, params) {
        const response = await api.get(`/events/hostel/${hostelId}`, { params });
        return response.data;
    },

    async register(data) {
        const response = await api.post('/events/register', data);
        return response.data;
    },

    async cancelRegistration(id) {
        const response = await api.post(`/events/${id}/cancel-registration`);
        return response.data;
    },

    async getRegistrations(id) {
        const response = await api.get(`/events/${id}/registrations`);
        return response.data;
    },

    async getStats(params) {
        const response = await api.get('/events/stats', { params });
        return response.data;
    },
};

export default eventService;