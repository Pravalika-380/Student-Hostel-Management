import api from './api';

export const feeService = {
    async getAll(params) {
        const response = await api.get('/fees', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/fees/${id}`);
        return response.data;
    },

    async generate(data) {
        const response = await api.post('/fees/generate', data);
        return response.data;
    },

    async getByStudent(studentId, params) {
        const response = await api.get(`/fees/student/${studentId}`, { params });
        return response.data;
    },

    async getSummary(studentId) {
        const response = await api.get(`/fees/summary/${studentId}`);
        return response.data;
    },

    async pay(data) {
        const response = await api.post('/fees/pay', data);
        return response.data;
    },

    async applyDiscount(data) {
        const response = await api.post('/fees/discount', data);
        return response.data;
    },

    async applyFine(data) {
        const response = await api.post('/fees/fine', data);
        return response.data;
    },

    async getReceipt(id) {
        const response = await api.get(`/fees/receipt/${id}`);
        return response.data;
    },

    async downloadReceipt(id) {
        const response = await api.get(`/fees/receipt/${id}/download`, {
            responseType: 'blob',
        });
        return response.data;
    },

    async getPending() {
        const response = await api.get('/fees/pending');
        return response.data;
    },

    async getStats(params) {
        const response = await api.get('/fees/stats', { params });
        return response.data;
    },
};

export default feeService;