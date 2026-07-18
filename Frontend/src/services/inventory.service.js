import api from './api';

export const inventoryService = {
    async getAll(params) {
        const response = await api.get('/inventory', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/inventory/${id}`);
        return response.data;
    },

    async create(data) {
        const response = await api.post('/inventory', data);
        return response.data;
    },

    async update(id, data) {
        const response = await api.put(`/inventory/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await api.delete(`/inventory/${id}`);
        return response.data;
    },

    async getByHostel(hostelId, params) {
        const response = await api.get(`/inventory/hostel/${hostelId}`, { params });
        return response.data;
    },

    async getByCategory(categoryId, params) {
        const response = await api.get(`/inventory/category/${categoryId}`, { params });
        return response.data;
    },

    async getLowStock(params) {
        const response = await api.get('/inventory/low-stock', { params });
        return response.data;
    },

    async updateStock(id, data) {
        const response = await api.patch(`/inventory/${id}/stock`, data);
        return response.data;
    },

    async purchase(data) {
        const response = await api.post('/inventory/purchase', data);
        return response.data;
    },

    async getCategories() {
        const response = await api.get('/inventory/categories');
        return response.data;
    },

    async createCategory(data) {
        const response = await api.post('/inventory/categories', data);
        return response.data;
    },

    async getStats(params) {
        const response = await api.get('/inventory/stats', { params });
        return response.data;
    },
};

export default inventoryService;