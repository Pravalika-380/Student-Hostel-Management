package com.example.service;

import com.example.dto.request.HostelRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.HostelResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface HostelService {
    HostelResponse createHostel(HostelRequest request);
    HostelResponse getHostelById(Long id);
    Page<HostelResponse> getAllHostels(Pageable pageable);
    HostelResponse updateHostel(Long id, HostelRequest request);
    ApiResponse deleteHostel(Long id);
}