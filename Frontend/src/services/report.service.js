import api from './api';

export const reportService = {
  // Generate reports
  async generate(filters) {
    const response = await api.post('/reports/generate', filters);
    return response.data;
  },

  // Export reports
  async export(filters, format) {
    const response = await api.post(`/reports/export/${format}`, filters, {
      responseType: 'blob',
    });
    return response.data;
  },

  // Attendance report
  async getAttendanceReport(filters) {
    const response = await api.get('/reports/attendance', { params: filters });
    return response.data;
  },

  async exportAttendance(filters, format) {
    const response = await api.get(`/reports/attendance/export/${format}`, {
      params: filters,
      responseType: 'blob',
    });
    return response.data;
  },

  // Fee report
  async getFeeReport(filters) {
    const response = await api.get('/reports/fee', { params: filters });
    return response.data;
  },

  async exportFee(filters, format) {
    const response = await api.get(`/reports/fee/export/${format}`, {
      params: filters,
      responseType: 'blob',
    });
    return response.data;
  },

  // Student report
  async getStudentReport(filters) {
    const response = await api.get('/reports/student', { params: filters });
    return response.data;
  },

  async exportStudent(filters, format) {
    const response = await api.get(`/reports/student/export/${format}`, {
      params: filters,
      responseType: 'blob',
    });
    return response.data;
  },

  // Dashboard reports
  async getDashboardReport() {
    const response = await api.get('/reports/dashboard');
    return response.data;
  },

  async getHostelReport(hostelId) {
    const response = await api.get(`/reports/hostel/${hostelId}`);
    return response.data;
  },

  async getRoomReport(roomId) {
    const response = await api.get(`/reports/room/${roomId}`);
    return response.data;
  },
};

export default reportService;