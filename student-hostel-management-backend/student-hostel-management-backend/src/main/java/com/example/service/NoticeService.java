package com.example.service;

import com.example.dto.request.NoticeRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.NoticeResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface NoticeService {
    NoticeResponse createNotice(NoticeRequest request);
    NoticeResponse getNoticeById(Long id);
    Page<NoticeResponse> getAllNotices(Pageable pageable);
    Page<NoticeResponse> getActiveNotices(Pageable pageable);
    Page<NoticeResponse> getPinnedNotices(Pageable pageable);
    NoticeResponse updateNotice(Long id, NoticeRequest request);
    NoticeResponse pinNotice(Long id);
    NoticeResponse unpinNotice(Long id);
    ApiResponse deleteNotice(Long id);
}