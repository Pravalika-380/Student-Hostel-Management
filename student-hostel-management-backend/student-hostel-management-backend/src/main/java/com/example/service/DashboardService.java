package com.example.service;

import com.example.dto.response.DashboardResponse;

public interface DashboardService {
    DashboardResponse getAdminDashboardStats();
    DashboardResponse getWardenDashboardStats();
    DashboardResponse getStudentDashboardStats(Long studentId);
}