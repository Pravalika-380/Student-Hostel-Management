package com.example.service;

import com.example.dto.request.StaffRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.StaffResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface StaffService {
    StaffResponse createStaff(StaffRequest request);
    StaffResponse getStaffById(Long id);
    StaffResponse getStaffByEmail(String email);
    StaffResponse getStaffByEmployeeId(String employeeId);
    Page<StaffResponse> getAllStaff(Pageable pageable);
    Page<StaffResponse> getStaffByHostel(Long hostelId, Pageable pageable);
    Page<StaffResponse> getStaffByHostelAndStatus(Long hostelId, String status, Pageable pageable);
    Page<StaffResponse> getStaffByDepartment(String department, Pageable pageable);
    Page<StaffResponse> searchStaff(String keyword, Pageable pageable);
    StaffResponse updateStaff(Long id, StaffRequest request);
    StaffResponse updateStaffStatus(Long id, String status);
    StaffResponse assignHostel(Long staffId, Long hostelId);
    StaffResponse activateStaff(Long id);
    StaffResponse deactivateStaff(Long id);
    ApiResponse deleteStaff(Long id);
    Long countActiveStaffByHostel(Long hostelId);
    List<String> getDistinctDepartments(Long hostelId);
}