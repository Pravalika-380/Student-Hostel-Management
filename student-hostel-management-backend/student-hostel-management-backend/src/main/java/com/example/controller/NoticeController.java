package com.example.controller;

import com.example.dto.request.NoticeRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.NoticeResponse;
import com.example.service.NoticeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notices")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
public class NoticeController {

    private final NoticeService noticeService;
    public NoticeController(NoticeService noticeService) {
    	this.noticeService = noticeService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<NoticeResponse> createNotice(@Valid @RequestBody NoticeRequest request) {
        return ResponseEntity.ok(noticeService.createNotice(request));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF', 'STUDENT')")
    public ResponseEntity<NoticeResponse> getNoticeById(@PathVariable Long id) {
        return ResponseEntity.ok(noticeService.getNoticeById(id));
    }

    @GetMapping
    public ResponseEntity<Page<NoticeResponse>> getAllNotices(Pageable pageable) {
        return ResponseEntity.ok(noticeService.getAllNotices(pageable));
    }

    @GetMapping("/active")
    public ResponseEntity<Page<NoticeResponse>> getActiveNotices(Pageable pageable) {
        return ResponseEntity.ok(noticeService.getActiveNotices(pageable));
    }

    @GetMapping("/pinned")
    public ResponseEntity<Page<NoticeResponse>> getPinnedNotices(Pageable pageable) {
        return ResponseEntity.ok(noticeService.getPinnedNotices(pageable));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<NoticeResponse> updateNotice(@PathVariable Long id, @Valid @RequestBody NoticeRequest request) {
        return ResponseEntity.ok(noticeService.updateNotice(id, request));
    }

    @PatchMapping("/{id}/pin")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<NoticeResponse> pinNotice(@PathVariable Long id) {
        return ResponseEntity.ok(noticeService.pinNotice(id));
    }

    @PatchMapping("/{id}/unpin")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<NoticeResponse> unpinNotice(@PathVariable Long id) {
        return ResponseEntity.ok(noticeService.unpinNotice(id));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<ApiResponse> deleteNotice(@PathVariable Long id) {
        return ResponseEntity.ok(noticeService.deleteNotice(id));
    }
}