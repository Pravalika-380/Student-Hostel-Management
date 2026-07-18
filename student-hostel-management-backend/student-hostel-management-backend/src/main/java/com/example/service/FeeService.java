package com.example.service;

import com.example.dto.request.FeeRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.FeeResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface FeeService {
    FeeResponse createFee(FeeRequest request);
    FeeResponse getFeeById(Long id);
    Page<FeeResponse> getStudentFees(Long studentId, Pageable pageable);
    Page<FeeResponse> getUnpaidFees(Long studentId, Pageable pageable);
    Page<FeeResponse> getOverdueFees(Pageable pageable);
    FeeResponse payFee(Long feeId, String paymentMethod);
    ApiResponse deleteFee(Long id);
}