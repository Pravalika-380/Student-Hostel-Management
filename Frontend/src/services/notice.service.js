import api from './api';

export const noticeService = {
    async getAll(params) {
        const response = await api.get('/notices', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/notices/${id}`);
        return response.data;
    },

    async create(data) {
        const response = await api.post('/notices', data);
        return response.data;
    },

    async update(id, data) {
        const response = await api.put(`/notices/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await api.delete(`/notices/${id}`);
        return response.data;
    },

    async getActive(params) {
        const response = await api.get('/notices/active', { params });
        return response.data;
    },

    async getByHostel(hostelId, params) {
        const response = await api.get(`/notices/hostel/${hostelId}`, { params });
        return response.data;
    },

    async getByDate(date, params) {
        const response = await api.get('/notices/date', { params, date });
        return response.data;
    },

    async markRead(id) {
        const response = await api.post(`/notices/${id}/read`);
        return response.data;
    },

    async getUnread() {
        const response = await api.get('/notices/unread');
        return response.data;
    },
};

export default noticeService;