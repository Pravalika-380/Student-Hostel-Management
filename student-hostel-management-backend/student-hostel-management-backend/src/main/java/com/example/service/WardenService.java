package com.example.service;

import com.example.dto.request.WardenRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.WardenResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface WardenService {
    WardenResponse createWarden(WardenRequest request);
    WardenResponse getWardenById(Long id);
    WardenResponse getWardenByEmail(String email);
    WardenResponse getWardenByEmployeeId(String employeeId);
    Page<WardenResponse> getAllWardens(Pageable pageable);
    Page<WardenResponse> getWardensByHostel(Long hostelId, Pageable pageable);
    Page<WardenResponse> getWardensByStatus(String status, Pageable pageable);
    Page<WardenResponse> searchWardens(String keyword, Pageable pageable);
    WardenResponse updateWarden(Long id, WardenRequest request);
    WardenResponse updateWardenStatus(Long id, String status);
    WardenResponse assignHostel(Long wardenId, Long hostelId);
    WardenResponse removeHostelAssignment(Long wardenId);
    ApiResponse deleteWarden(Long id);
    Long countActiveWardensByHostel(Long hostelId);
    List<WardenResponse> getUnassignedWardens();
}