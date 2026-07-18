import api from './api';

export const studentService = {
    async getAll(params) {
        const response = await api.get('/students', { params });
        return response.data;
    },

    async getById(id) {
        const response = await api.get(`/students/${id}`);
        return response.data;
    },

    async getByStudentId(studentId) {
        const response = await api.get(`/students/student-id/${studentId}`);
        return response.data;
    },

    async create(data) {
        const response = await api.post('/students', data);
        return response.data;
    },

    async update(id, data) {
        const response = await api.put(`/students/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await api.delete(`/students/${id}`);
        return response.data;
    },

    async activate(id) {
        const response = await api.post(`/students/${id}/activate`);
        return response.data;
    },

    async deactivate(id) {
        const response = await api.post(`/students/${id}/deactivate`);
        return response.data;
    },

    async transferRoom(data) {
        const response = await api.post('/students/transfer-room', data);
        return response.data;
    },

    async getProfile() {
        const response = await api.get('/students/profile');
        return response.data;
    },

    async updateProfile(data) {
        const response = await api.put('/students/profile', data);
        return response.data;
    },

    async uploadPhoto(id, file) {
        const formData = new FormData();
        formData.append('file', file);
        const response = await api.post(`/students/${id}/photo`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    async exportToExcel(params) {
        const response = await api.get('/students/export/excel', {
            params,
            responseType: 'blob',
        });
        return response.data;
    },

    async exportToPDF(params) {
        const response = await api.get('/students/export/pdf', {
            params,
            responseType: 'blob',
        });
        return response.data;
    },
};

export default studentService;