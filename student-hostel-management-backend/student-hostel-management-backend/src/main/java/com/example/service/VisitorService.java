package com.example.service;

import com.example.dto.request.VisitorLogRequest;
import com.example.dto.request.VisitorRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.VisitorLogResponse;
import com.example.dto.response.VisitorResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface VisitorService {
    VisitorResponse createVisitor(VisitorRequest request);
    VisitorResponse getVisitorById(Long id);
    Page<VisitorResponse> getAllVisitors(Pageable pageable);
    VisitorLogResponse logVisitorEntry(VisitorLogRequest request);
    VisitorLogResponse checkOutVisitor(Long logId);
    Page<VisitorLogResponse> getActiveVisitors(Pageable pageable);
    VisitorResponse updateVisitor(Long id, VisitorRequest request);
    ApiResponse deleteVisitor(Long id);
}