package com.example.service;

import com.example.dto.request.MaintenanceRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.MaintenanceResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface MaintenanceService {
    MaintenanceResponse createMaintenanceRequest(MaintenanceRequest request);
    MaintenanceResponse getMaintenanceById(Long id);
    Page<MaintenanceResponse> getAllMaintenanceRequests(Pageable pageable);
    Page<MaintenanceResponse> getPendingRequests(Pageable pageable);
    MaintenanceResponse updateMaintenanceRequest(Long id, MaintenanceRequest request);
    MaintenanceResponse assignStaff(Long id, Long staffId);
    MaintenanceResponse completeMaintenance(Long id, String resolutionNotes);
    ApiResponse deleteMaintenanceRequest(Long id);
}