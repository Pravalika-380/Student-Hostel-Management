package com.example.service;

import com.example.dto.request.LeaveRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.LeaveResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface LeaveService {
    LeaveResponse applyLeave(LeaveRequest request);
    LeaveResponse getLeaveById(Long id);
    Page<LeaveResponse> getStudentLeaves(Long studentId, Pageable pageable);
    Page<LeaveResponse> getPendingLeaves(Pageable pageable);
    LeaveResponse updateLeave(Long id, LeaveRequest request);
    LeaveResponse approveLeave(Long id, String comments);
    LeaveResponse rejectLeave(Long id, String reason);
    ApiResponse deleteLeave(Long id);
}