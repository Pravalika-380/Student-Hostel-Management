package com.example.service;

import com.example.dto.request.ComplaintRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.ComplaintResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ComplaintService {
    
    ComplaintResponse createComplaint(ComplaintRequest request);
    
    ComplaintResponse getComplaintById(Long id);
    
    Page<ComplaintResponse> getStudentComplaints(Long studentId, Pageable pageable);
    
    Page<ComplaintResponse> getActiveComplaints(Pageable pageable);
    
    ComplaintResponse updateComplaint(Long id, ComplaintRequest request);
    
    ComplaintResponse resolveComplaint(Long id, String resolution);
    
    ApiResponse deleteComplaint(Long id);
}
